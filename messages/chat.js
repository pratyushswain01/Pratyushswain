import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInAnonymously, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig, adminPublicKey } from "./config.js";

const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
const $ = id => document.getElementById(id), admin = "admin" in document.body.dataset;
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const EC = {name:"ECDH",namedCurve:"P-256"};
const say = t => $("status").textContent = t;
let priv, thread, aes, seen = "";

const shared = async (mine, theirJwk) => crypto.subtle.deriveKey(
 {name:"ECDH",public:await crypto.subtle.importKey("jwk",theirJwk,EC,false,[])},
 mine,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
const aad = fromAdmin => enc.encode(thread+(fromAdmin?":a":":v"));
const threadRef = id => doc(db,"threads",id);
const messagesRef = id => collection(db,"threads",id,"messages");
const keyRef = doc(db,"admin_key","primary");
const check = snap => { if(!snap.exists()) throw Error("Required record not found."); return snap.data(); };

function store(mode, fn) {
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open("private-chat-firebase",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("keys");
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{const tx=req.result.transaction("keys",mode),r=fn(tx.objectStore("keys"));r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);};
 });
}
async function visitor(){
 if(!adminPublicKey) throw Error("Messaging is not configured yet. Please contact the site owner by email.");
 let user=auth.currentUser;
 if(!user){await signInAnonymously(auth);user=auth.currentUser;}
 let pair=await store("readonly",s=>s.get(user.uid));
 if(!pair){pair=await crypto.subtle.generateKey(EC,false,["deriveKey"]);await store("readwrite",s=>s.put(pair,user.uid));}
 thread=user.uid;priv=pair.privateKey;aes=await shared(priv,adminPublicKey);
 say("Ready.");
}
async function ensureThread(){
 const ref=threadRef(thread),snap=await getDoc(ref);
 if(!snap.exists()){
  const user=auth.currentUser,pair=await store("readonly",s=>s.get(user.uid));
  await setDoc(ref,{id:thread,pubkey:await crypto.subtle.exportKey("jwk",pair.publicKey),createdAt:serverTimestamp()});
 }
}
async function load(){
 if(!thread)return;
 const id=thread, key=aes;
 const snap=await getDocs(query(messagesRef(id),orderBy("createdAt","asc")));
 if(id!==thread||seen===id+snap.size)return;
 const items=[];
 for(const m of snap.docs){
  const v=m.data(),p=document.createElement("p");
  try{p.textContent=dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un(v.iv),additionalData:aad(v.fromAdmin)},key,un(v.body)));}
  catch{p.textContent="[Could not decrypt this message]";}
  if(v.fromAdmin===admin)p.className="me";items.push(p);
 }
 if(id!==thread)return;seen=id+snap.size;$("log").replaceChildren(...items);
}
$("send").onsubmit=async e=>{
 e.preventDefault();const button=e.target.querySelector("button");button.disabled=true;
 try{
  if(!admin)await ensureThread();
  let text=$("text").value;
  if(!admin&&$("name").value)text="From: "+$("name").value+"\n"+text;
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const body=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad(admin)},aes,enc.encode(text));
  await addDoc(messagesRef(thread),{fromAdmin:admin,iv:b64(iv),body:b64(body),createdAt:serverTimestamp()});
  $("text").value="";
  if(!admin){$("name").required=false;$("name").value="";$("name").hidden=true;}
  say("Sent.");seen="";await load();
 }catch(err){console.error("PRIVATE MESSAGING SEND FAILURE:", err);
console.error("ERROR STACK:", err?.stack);
say("Not sent: "+(err?.message || String(err)));}
 button.disabled=false;
};
async function adminKey(pass){
 const derive=async salt=>crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:600000,hash:"SHA-256"},
  await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveKey"]),
  {name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
 const snap=await getDoc(keyRef);let row;
 if(!snap.exists()){
  const pair=await crypto.subtle.generateKey(EC,true,["deriveKey"]);
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const jwk=enc.encode(JSON.stringify(await crypto.subtle.exportKey("jwk",pair.privateKey)));
  const wrapped=await crypto.subtle.encrypt({name:"AES-GCM",iv},await derive(salt),jwk);
  row={salt:b64(salt),iv:b64(iv),wrapped:b64(wrapped),pub:await crypto.subtle.exportKey("jwk",pair.publicKey)};
  await setDoc(keyRef,row);
 }else row=check(snap);
 const jwk=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un(row.iv)},await derive(un(row.salt)),un(row.wrapped))));
 if(!adminPublicKey){$("setup").hidden=false;$("setup").value="export const adminPublicKey = "+JSON.stringify(row.pub)+";";}
 return crypto.subtle.importKey("jwk",jwk,EC,false,["deriveKey"]);
}
async function inbox(){
 const snap=await getDocs(query(collection(db,"threads"),orderBy("createdAt","desc")));
 const list=snap.docs.map(d=>d.data());
 $("threads").replaceChildren(...list.map(t=>{
  const b=document.createElement("button");b.textContent=t.createdAt?.toDate?.().toLocaleString()||"New conversation";
  b.onclick=async()=>{thread=t.id;aes=await shared(priv,t.pubkey);seen="";$("log").replaceChildren();$("send").hidden=false;await load();};
  return b;
 }));
 say(list.length?list.length+" conversation(s)":"No messages yet.");
}
if(admin){
 $("login").onsubmit=async e=>{
  e.preventDefault();
  try{
   const credential=await signInWithEmailAndPassword(auth,$("email").value,$("pw").value);
   // Firestore rules enforce this account's UID as the only administrator.
   priv=await adminKey($("pass").value);
   $("login").reset();$("login").hidden=true;await inbox();
   setInterval(()=>inbox().catch(err=>say(err.message)),8000);
  }catch(err){say("Could not open: "+err.message);}
 };
}else{
 visitor().then(async()=>{await load();setInterval(()=>load().catch(e=>say(e.message)),8000);}).catch(e=>say(e.message));
}
