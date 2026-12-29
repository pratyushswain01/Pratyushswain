(function () {
  var white = document.getElementById('white');
  if (!white) return;
  var base = 'https://firestore.googleapis.com/v1/projects/pratyushswain-personal/databases/(default)/documents';
  var key = '?key=AIzaSyAKR9fpma8qOukOIo1XU7YU5I6Tr_OXPwI';
  function post(url, data) { return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); }

  var css = document.createElement('style');
  css.textContent =
    '#white{height:94vh;height:94dvh;justify-content:flex-start;overflow-y:auto}#white>:first-child{margin-top:auto}#white>*{flex:none}#white h2{margin:6px 0;font-size:clamp(20px,5vw,30px)}#white p{margin:5px 0}#art{max-height:22vh}' +
    '.fbtns{display:flex;gap:10px;justify-content:center;margin:8px}.fbtns>*{margin:0!important;background:#1D5C58;color:#fff!important;border:0;border-radius:30px;padding:10px 20px;font:600 15px sans-serif;text-decoration:none;cursor:pointer}' +
    '#slide{display:flex;align-items:center;gap:6px;width:min(640px,100%)}#slide[hidden]{display:none}#track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;flex:1;padding:8px 2px}' +
    '.card{flex:0 0 min(230px,80%);scroll-snap-align:center;background:#FBF9F4;border:1px solid #e4d5bc;border-radius:18px;padding:12px;box-shadow:0 4px 14px #0001;overflow-wrap:anywhere;font-size:14px}' +
    '.card b{display:block;color:#C08F45;font-size:18px}.arrow{border:1px solid #1D5C58;background:#fff;color:#1D5C58;border-radius:50%;width:32px;height:32px;cursor:pointer}' +
    '#fbox{border:0;border-radius:22px;width:min(380px,90vw);padding:22px;text-align:center;font:15px sans-serif;background:#FBF9F4;color:#24211D;box-shadow:0 30px 80px #0005}#fbox::backdrop{background:#14202B99}' +
    '#stars button{background:none;border:0;font-size:36px;color:#d8cfc0;cursor:pointer;padding:0 3px}#stars button.on{color:#E0A93B}' +
    '#fbox textarea{width:100%;box-sizing:border-box;height:90px;border:1px solid #A9824C;border-radius:12px;padding:10px;font:inherit}';
  document.head.appendChild(css);

  white.insertAdjacentHTML('beforeend',
    '<div class="fbtns"><a href="mailto:email@pratyushswain.in">Email team</a><button type="button" id="fopen">&#9733; Give feedback</button></div>' +
    '<div id="slide" hidden><button type="button" class="arrow" data-d="-1" aria-label="Previous">&#8249;</button><div id="track"></div><button type="button" class="arrow" data-d="1" aria-label="Next">&#8250;</button></div>');
  document.body.insertAdjacentHTML('beforeend',
    '<dialog id="fbox"><h3>How was your visit?</h3><div id="stars"></div><textarea maxlength="300" placeholder="Your feedback (no names or personal details)"></textarea>' +
    '<p>Anonymous. It may be shown publicly after review.</p><p id="fmsg" role="status"></p><div class="fbtns"><button type="button" id="fsend">Send</button><button type="button" id="fclose">Close</button></div></dialog>');

  var box = document.getElementById('fbox'), text = box.querySelector('textarea'), msg = document.getElementById('fmsg'), send = document.getElementById('fsend'), rating = 0;
  var stars = [1, 2, 3, 4, 5].map(function (n) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = '\u2605'; b.setAttribute('aria-label', n + ' star');
    b.onclick = function () { pick(n); };
    document.getElementById('stars').appendChild(b);
    return b;
  });
  function pick(n) { rating = n; stars.forEach(function (s, i) { s.className = i < n ? 'on' : ''; }); }
  document.getElementById('fopen').onclick = function () { msg.textContent = ''; box.showModal(); };
  document.getElementById('fclose').onclick = function () { box.close(); };
  send.onclick = function () {
    var body = text.value.trim();
    if (!rating || body.length < 3) { msg.textContent = 'Choose stars and write a few words.'; return; }
    send.disabled = true;
    post(base + '/feedback' + key, { fields: { stars: { integerValue: rating }, body: { stringValue: body }, approved: { booleanValue: false } } })
      .then(function (r) { if (!r.ok) throw 0; text.value = ''; pick(0); msg.textContent = 'Thank you! It will appear after review.'; })
      .catch(function () { msg.textContent = 'Could not send. Please try later.'; })
      .then(function () { send.disabled = false; });
  };
  var track = document.getElementById('track');
  white.querySelectorAll('.arrow').forEach(function (a) {
    a.onclick = function () { track.scrollBy({ left: a.dataset.d * 242, behavior: 'smooth' }); };
  });
  post(base + ':runQuery' + key, { structuredQuery: { from: [{ collectionId: 'feedback' }], where: { fieldFilter: { field: { fieldPath: 'approved' }, op: 'EQUAL', value: { booleanValue: true } } }, limit: 50 } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (list) {
      list.filter(function (x) { return x.document; }).forEach(function (x) {
        var f = x.document.fields, n = Number(f.stars.integerValue);
        var card = document.createElement('div'), s = document.createElement('b'), p = document.createElement('span');
        card.className = 'card';
        s.textContent = '\u2605'.repeat(n) + '\u2606'.repeat(5 - n);
        p.textContent = f.body.stringValue;
        card.append(s, p); track.appendChild(card);
      });
      document.getElementById('slide').hidden = !track.children.length;
    })
    .catch(function () {});
})();