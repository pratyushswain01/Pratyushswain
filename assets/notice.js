(function () {
  var css = document.createElement('style');
  css.textContent =
    '.rb{position:fixed;width:340px;overflow:hidden;white-space:nowrap;pointer-events:none;z-index:9;padding:7px 0;font:bold 13px sans-serif;box-shadow:0 3px 10px #0004}' +
    '.rb span{display:inline-block;animation:run 12s linear infinite}' +
    '.rb1{top:62px;right:-95px;transform:rotate(40deg);background:#C08F45;color:#14202B}' +
    '.rb2{bottom:62px;left:-95px;transform:rotate(40deg);background:#1D5C58;color:#fff}' +
    '@keyframes run{to{transform:translateX(-50%)}}' +
    '#note{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:min(92vw,460px);max-height:85vh;overflow:auto;z-index:20;background:#FBF9F4;color:#24211D;border:2px solid #C08F45;border-radius:18px;padding:22px;font:16px/1.5 sans-serif;box-shadow:0 20px 60px #0006}' +
    '#note button{background:#1D5C58;color:#fff;border:0;border-radius:30px;padding:10px 22px;cursor:pointer}' +
    '@media(max-width:600px){.rb{width:260px;font-size:10px}.rb1{right:-80px}.rb2{left:-80px}}' +
    '@media(prefers-reduced-motion:reduce){.rb span{animation:none}}';
  document.head.appendChild(css);
  function ribbon(cls, text) {
    var d = document.createElement('div'), s = document.createElement('span');
    d.className = 'rb ' + cls;
    s.textContent = (text + ' \u2022 ').repeat(8);
    d.appendChild(s); document.body.appendChild(d);
  }
  ribbon('rb1', 'DEVELOPMENT IN PROGRESS');
  ribbon('rb2', 'WE ARE UPDATING OUR TERMS');
  try { if (localStorage.getItem('note-2027')) return; } catch (e) {}
  var n = document.createElement('div');
  n.id = 'note'; n.setAttribute('role', 'dialog'); n.setAttribute('aria-label', 'Website update');
  n.innerHTML = '<h2>What\u2019s new</h2>' +
    '<p>Visit <a href="https://pratyushswain.in">pratyushswain.in</a> and explore our newly redesigned UI/UX, enhanced encrypted conversation features, and latest updates.</p>' +
    '<p>We\u2019ve also updated our Terms &amp; Policies for 2027\u201328 and introduced a new <a href="/copyright/">Copyright Module</a> to make the platform more secure, transparent, and user-friendly.</p>' +
    '<p>Do take a look, explore the new experience, and share your feedback.</p>' +
    '<button type="button">Explore now</button>';
  n.querySelector('button').onclick = function () {
    n.remove(); try { localStorage.setItem('note-2027', '1'); } catch (e) {}
  };
  document.body.appendChild(n);
})();
/* HEADER-STRIP */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.rb{width:480px}.rb1{top:95px;right:-130px}.rb2{bottom:95px;left:-130px}' +
    '.rb span{animation:run 14s linear infinite}' +
    '#sec{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 22px;padding:6px 12px;background:#14202B;color:#FBF9F4;font:13px sans-serif}' +
    '#sec b{color:#8FE0B0;font-weight:600}' +
    '@media(max-width:600px){.rb{width:340px}.rb1{top:70px;right:-100px}.rb2{bottom:70px;left:-100px}}';
  document.head.appendChild(css);
  var bar = document.createElement('div'), s = document.createElement('b'), dev = document.createElement('span');
  bar.id = 'sec';
  s.setAttribute('role', 'status');
  s.textContent = 'Checking connection\u2026';
  dev.textContent = 'Team Developer: Pratyush Swain';
  bar.append(s, dev);
  var head = document.querySelector('header');
  if (head) head.before(bar); else document.body.prepend(bar);
  setTimeout(function () {
    s.textContent = location.protocol === 'https:' ? '\uD83D\uDD12 Secure HTTPS connection' : 'Connection is not secure';
  }, 1500);
})();
/* SCROLL-WALL */
(function () {
  if (/^\/(privacy|terms|copyright|messages)/.test(location.pathname)) return;
  var css = document.createElement('style');
  css.textContent =
    '#blur,#white{position:fixed;left:0;right:0;bottom:0;opacity:0;pointer-events:none}' +
    '#blur{height:75vh;z-index:11;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);-webkit-mask-image:linear-gradient(transparent,#000 60%);mask-image:linear-gradient(transparent,#000 60%);background:linear-gradient(transparent,#fff9)}' +
    '#white{height:80vh;z-index:12;visibility:hidden;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:24px;box-sizing:border-box;background:linear-gradient(transparent,#fff 40%);color:#24211D;font:16px/1.5 sans-serif}' +
    '#white a{margin:0 8px;color:#1D5C58}#white button{margin-top:14px;background:#1D5C58;color:#fff;border:0;border-radius:30px;padding:11px 26px;cursor:pointer}' +
    '#dev{position:fixed;right:16px;bottom:140px;z-index:13;max-width:270px;background:#fff;color:#24211D;border-radius:18px;padding:16px 20px;font:15px/1.4 sans-serif;box-shadow:0 10px 35px #0003;display:none}';
  document.head.appendChild(css);
  function make(id, html) { var d = document.createElement('div'); d.id = id; d.innerHTML = html; document.body.appendChild(d); return d; }
  var blur = make('blur', '');
  var card = make('dev', '<b>We are under development</b><br>Please check back soon.');
  var white = make('white', '<h2>We are under development</h2><p>Please read our new 2027&ndash;28 policies.</p><p><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms</a><a href="/copyright/">Copyright</a></p>');
  function clamp(n) { return Math.max(0, Math.min(1, n)); }
  function update() {
    if (scrollY > innerHeight * 2) scrollTo({ top: innerHeight * 2, behavior: 'instant' });
    var y = scrollY / innerHeight, w = clamp((y - 1.4) / 0.6);
    card.style.display = y > 0.3 && w === 0 ? 'block' : 'none';
    blur.style.opacity = clamp((y - 0.7) / 0.6);
    white.style.opacity = w;
    white.style.transform = 'translateY(' + (1 - w) * 40 + '%)';
    white.style.visibility = w > 0 ? 'visible' : 'hidden';
    white.style.pointerEvents = w > 0.8 ? 'auto' : 'none';
  }
  addEventListener('scroll', update, { passive: true });
  update();
})();
/* TOOLS */
(function () {
  var css = document.createElement('style');
  css.textContent =
    'iframe.skiptranslate,.goog-te-banner-frame,body>.skiptranslate,.VIpgJd-ZVi9od-ORHb-OEVmcd,#goog-gt-tt{display:none!important;visibility:hidden!important}' +
    'html body{top:0!important}.rb1{top:190px}' +
    '#fs{display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle}' +
    '#fs button{border:1px solid #1D5C58;background:#fffdf9;color:#1D5C58;border-radius:14px;padding:4px 9px;cursor:pointer}' +
    '#agree{position:fixed;left:14px;bottom:76px;z-index:10;max-width:250px;background:#fffdf9;color:#24211D;border:1px solid #A9824C;border-radius:14px;padding:12px 14px;font:13px/1.4 sans-serif;box-shadow:0 8px 24px #0002}' +
    '#agree button{margin-top:8px;background:#1D5C58;color:#fff;border:0;border-radius:20px;padding:6px 16px;cursor:pointer}';
  document.head.appendChild(css);

  var size = 1;
  try { size = Number(localStorage.getItem('text-size')) || 1; } catch (e) {}
  function apply(n) {
    size = Math.max(0.85, Math.min(1.3, n));
    document.querySelectorAll('main,footer').forEach(function (el) { el.style.zoom = size; });
    try { localStorage.setItem('text-size', size); } catch (e) {}
  }
  var box = document.createElement('span');
  box.id = 'fs'; box.className = 'notranslate';
  [['A\u2212', -0.1, 'Decrease text size'], ['A+', 0.1, 'Increase text size']].forEach(function (x) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = x[0]; b.title = x[2]; b.setAttribute('aria-label', x[2]);
    b.onclick = function () { apply(size + x[1]); };
    box.appendChild(b);
  });
  var lang = document.getElementById('siteLanguage');
  var spot = lang ? lang.parentNode : document.querySelector('header');
  if (spot) spot.appendChild(box);
  apply(size);

  try { if (localStorage.getItem('terms-2027')) return; } catch (e) {}
  var a = document.createElement('div');
  a.id = 'agree';
  a.innerHTML = 'I accept the <a href="/terms/">Terms</a>, <a href="/privacy/">Privacy</a> and <a href="/copyright/">Copyright</a> notices.<br><button type="button">Accept</button>';
  a.querySelector('button').onclick = function () {
    a.remove(); try { localStorage.setItem('terms-2027', new Date().toISOString()); } catch (e) {}
  };
  document.body.appendChild(a);
})();
/* LANG */
(function () {
  var sel = document.getElementById('siteLanguage');
  if (!sel) return;
  var saved = (document.cookie.match(/googtrans=\/en\/(hi|or)/) || [])[1];
  if (saved) sel.value = saved;
  var T = {
    en: ['Namaskar, I am', 'Pratyush Swain'],
    hi: ['\u0928\u092e\u0938\u094d\u0915\u093e\u0930, \u092e\u0948\u0902 \u0939\u0942\u0901', '\u092a\u094d\u0930\u0924\u094d\u092f\u0941\u0937 \u0938\u094d\u0935\u093e\u0908\u0902'],
    or: ['\u0b28\u0b2e\u0b38\u0b4d\u0b15\u0b3e\u0b30, \u0b2e\u0b41\u0b01', '\u0b2a\u0b4d\u0b30\u0b24\u0b4d\u0b5f\u0b41\u0b37 \u0b38\u0b4d\u0b71\u0b3e\u0b07\u0b01']
  };
  function keep(el, text) {
    if (!el) return;
    el.classList.add('notranslate'); el.setAttribute('translate', 'no');
    el.textContent = text;
  }
  function apply() {
    var t = T[sel.value] || T.en, brand = document.querySelector('.brand');
    keep(document.querySelector('.hero p.hi'), t[0]);
    keep(document.querySelector('.hero h1'), t[1]);
    if (brand) {
      var img = brand.querySelector('img'), name = document.createElement('span');
      keep(name, t[1]);
      brand.replaceChildren.apply(brand, img ? [img, name] : [name]);
    }
  }
  sel.addEventListener('change', apply);
  apply();
  setInterval(function () {
    document.querySelectorAll('iframe.skiptranslate,.goog-te-banner-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd').forEach(function (el) {
      el.style.setProperty('display', 'none', 'important');
    });
    document.body.style.setProperty('top', '0', 'important');
  }, 500);
})();
/* NAME */
(function () {
  var sel = document.getElementById('siteLanguage');
  if (!sel) return;
  var T = {
    en: ['Pratyush Swain', 'Secure HTTPS connection', 'Connection is not secure', 'Team Developer: '],
    hi: ['\u092a\u094d\u0930\u0924\u094d\u092f\u0941\u0937 \u0938\u094d\u0935\u093e\u0908\u0902', '\u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 HTTPS \u0915\u0928\u0947\u0915\u094d\u0936\u0928', '\u0915\u0928\u0947\u0915\u094d\u0936\u0928 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948', '\u091f\u0940\u092e \u0921\u0947\u0935\u0932\u092a\u0930: '],
    or: ['\u0b2a\u0b4d\u0b30\u0b24\u0b4d\u0b5f\u0b41\u0b37 \u0b38\u0b4d\u0b71\u0b3e\u0b07\u0b01', '\u0b38\u0b41\u0b30\u0b15\u0b4d\u0b37\u0b3f\u0b24 HTTPS \u0b38\u0b02\u0b2f\u0b4b\u0b17', '\u0b38\u0b02\u0b2f\u0b4b\u0b17 \u0b38\u0b41\u0b30\u0b15\u0b4d\u0b37\u0b3f\u0b24 \u0b28\u0b41\u0b39\u0b47\u0b01', '\u0b1f\u0b3f\u0b2e\u0b4d \u0b21\u0b47\u0b2d\u0b32\u0b2a\u0b30\u0b4d: ']
  };
  function lock(el) { el.classList.add('notranslate'); el.setAttribute('translate', 'no'); }
  function set(el, text) { if (el && el.textContent !== text) el.textContent = text; }
  var found = [];
  document.querySelectorAll('main,footer').forEach(function (root) {
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) {
      if (n.nodeValue.indexOf('Pratyush Swain') > -1 && !n.parentNode.closest('.notranslate,script')) found.push(n);
    }
  });
  found.forEach(function (node) {
    var box = document.createDocumentFragment();
    node.nodeValue.split('Pratyush Swain').forEach(function (part, i) {
      if (i) { var s = document.createElement('span'); s.className = 'myname'; lock(s); s.textContent = 'Pratyush Swain'; box.appendChild(s); }
      box.appendChild(document.createTextNode(part));
    });
    node.replaceWith(box);
  });
  function apply() {
    var t = T[sel.value] || T.en, bar = document.getElementById('sec');
    document.querySelectorAll('.myname').forEach(function (s) { set(s, t[0]); });
    if (!bar) return;
    lock(bar);
    var status = bar.querySelector('b');
    if (status && !/\u2026/.test(status.textContent)) set(status, location.protocol === 'https:' ? '\uD83D\uDD12 ' + t[1] : t[2]);
    set(bar.querySelector('span'), t[3] + t[0]);
  }
  sel.addEventListener('change', apply);
  apply();
  setInterval(apply, 500);
})();
/* CORNERS */
(function () {
  var gold = document.querySelector('.rb1');
  if (!gold) return;
  var phone = window.matchMedia('(max-width:700px)').matches;
  var css = document.createElement('style');
  css.textContent =
    '#c1{position:fixed;right:0;overflow:hidden;pointer-events:none;z-index:5;width:' + (phone ? 200 : 270) + 'px;height:' + (phone ? 200 : 270) + 'px}' +
    '#c1 .rb{position:absolute;bottom:auto;left:auto;transform:rotate(40deg);' + (phone ? 'width:300px;right:-75px;top:62px' : 'width:440px;right:-115px;top:89px') + '}' +
    '.rb.rb2{position:fixed;top:auto;right:auto;z-index:5;transform:rotate(40deg);' + (phone ? 'width:300px;left:-75px;bottom:62px' : 'width:460px;left:-115px;bottom:99px') + '}' +
    '#agree{left:auto;right:16px;bottom:130px}' +
    (phone ? '.rb{font-size:10px;padding:6px 0}#sec{flex-direction:column;align-items:center;gap:2px}#fs{display:none}#agree{max-width:190px;font-size:12px;padding:8px 10px}' : '');
  document.head.appendChild(css);
  if (phone) document.querySelectorAll('main,footer').forEach(function (el) { el.style.zoom = 1; });
  var box = document.createElement('div');
  box.id = 'c1';
  box.appendChild(gold);
  document.body.appendChild(box);
  function place() {
    var anchor = document.getElementById('ny') || document.querySelector('header');
    box.style.top = (anchor ? Math.max(0, anchor.getBoundingClientRect().bottom) : 0) + 'px';
  }
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);
  addEventListener('load', place);
  place();
  setInterval(place, 1000);
})();
/* BUILD-ART */
(function () {
  var white = document.getElementById('white');
  if (!white) return;
  var css = document.createElement('style');
  css.textContent =
    '#art{width:min(360px,80vw);max-height:32vh}' +
    '#art .hook{animation:drop 3s ease-in-out infinite}@keyframes drop{0%,100%{transform:translateY(0)}50%{transform:translateY(38px)}}' +
    '#art .blk{animation:pop 3s infinite}@keyframes pop{0%{opacity:0}35%,85%{opacity:1}100%{opacity:0}}' +
    '#art .gear{transform-origin:286px 170px;animation:turn 4s linear infinite}@keyframes turn{to{transform:rotate(360deg)}}';
  document.head.appendChild(css);
  var svg =
    '<svg id="art" viewBox="0 0 320 210" role="img" aria-label="A web page under construction">' +
    '<rect x="30" y="50" width="230" height="140" rx="10" fill="#FBF9F4" stroke="#1D5C58" stroke-width="3"/>' +
    '<path d="M30 74H260" stroke="#1D5C58" stroke-width="3"/>' +
    '<circle cx="44" cy="62" r="4" fill="#D9534F"/><circle cx="58" cy="62" r="4" fill="#C08F45"/><circle cx="72" cy="62" r="4" fill="#1D5C58"/>' +
    '<rect class="blk" x="46" y="88" width="198" height="26" rx="4" fill="#1D5C58"/>' +
    '<rect class="blk" style="animation-delay:.4s" x="46" y="124" width="92" height="50" rx="4" fill="#C08F45"/>' +
    '<rect class="blk" style="animation-delay:.8s" x="152" y="124" width="92" height="12" rx="4" fill="#8FB4CC"/>' +
    '<rect class="blk" style="animation-delay:1.1s" x="152" y="144" width="70" height="12" rx="4" fill="#8FB4CC"/>' +
    '<path d="M300 190V10H150" fill="none" stroke="#C08F45" stroke-width="6"/>' +
    '<g class="hook"><path d="M175 -30V34" stroke="#24211D" stroke-width="2"/><rect x="158" y="34" width="34" height="22" rx="3" fill="#D9534F"/></g>' +
    '<g class="gear"><circle cx="286" cy="170" r="17" fill="none" stroke="#24211D" stroke-width="8" stroke-dasharray="7 6.35"/><circle cx="286" cy="170" r="11" fill="#24211D"/><circle cx="286" cy="170" r="4" fill="#fff"/></g>' +
    '<text x="170" y="174" font-family="monospace" font-size="20" fill="#24211D">&lt;/&gt;</text>' +
    '</svg>';
  white.insertAdjacentHTML('afterbegin', svg);
})();
/* EXTRAS */
(function () {
  var white = document.getElementById('white');
  if (!white) return;
  var css = document.createElement('style');
  css.textContent =
    '#white{height:94vh;height:94dvh}#white h2{margin:6px 0;font-size:clamp(20px,5vw,30px)}#white p{margin:6px 0}#art{max-height:24vh;flex-shrink:1;min-height:0}' +
    '#prog{width:min(360px,80vw);height:10px;flex:none;border-radius:10px;margin:8px 0;background:repeating-linear-gradient(45deg,#C08F45 0 12px,#F6DC9A 12px 24px);background-size:34px 34px;animation:move 1s linear infinite}' +
    '@keyframes move{to{background-position:34px 0}}' +
    '#steps{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:6px 0;max-width:520px}' +
    '#steps span{border:1px solid #1D5C58;border-radius:20px;padding:3px 11px;font-size:13px}' +
    '#steps .done{background:#1D5C58;color:#fff}' +
    '#go{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}' +
    '#white #go a{margin:0;background:#1D5C58;color:#fff;border-radius:30px;padding:9px 18px;text-decoration:none;transition:transform .2s}' +
    '#white #go a:hover{transform:translateY(-3px)}';
  document.head.appendChild(css);
  white.insertAdjacentHTML('beforeend',
    '<div id="prog" aria-hidden="true"></div>' +
    '<div id="steps"><span class="done">&#10003; New design</span><span class="done">&#10003; New Year theme</span><span class="done">&#10003; 2027&ndash;28 policies</span><span>&#9881; Private messaging</span><span>&#9881; More features</span></div>' +
    '<div id="go"><a href="mailto:email@pratyushswain.in">Email me</a><a href="/messages/">Send a message</a><a href="https://github.com/pratyushswain01" target="_blank" rel="noopener">GitHub</a></div>');
})();
/* PC-ART */
(function () {
  var old = document.getElementById('art');
  if (!old) return;
  var css = document.createElement('style');
  css.textContent =
    '#art .s{transform-box:fill-box;transform-origin:left center;animation:show 6s ease-out infinite both}' +
    '@keyframes show{0%{opacity:0;transform:scaleX(0)}10%,70%{opacity:1;transform:scaleX(1)}80%,100%{opacity:0;transform:scaleX(1)}}' +
    '#art .cur{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}' +
    '@media(prefers-reduced-motion:reduce){#art *{animation:none!important}}';
  document.head.appendChild(css);
  function bar(x, y, w, h, color, delay) {
    return '<rect class="s" style="animation-delay:' + delay + 's" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + color + '"/>';
  }
  var svg =
    '<svg id="art" class="notranslate" viewBox="0 0 360 250" role="img" aria-label="Computer building the pratyush.dev website">' +
    '<rect x="14" y="6" width="332" height="200" rx="12" fill="#24211D"/>' +
    '<rect x="24" y="16" width="312" height="180" rx="4" fill="#FBF9F4"/>' +
    '<circle cx="36" cy="28" r="3.5" fill="#D9534F"/><circle cx="47" cy="28" r="3.5" fill="#C08F45"/><circle cx="58" cy="28" r="3.5" fill="#1D5C58"/>' +
    '<rect x="72" y="20" width="250" height="16" rx="8" fill="#fff" stroke="#A9824C"/>' +
    '<text x="197" y="32" text-anchor="middle" font-family="monospace" font-size="11" fill="#24211D">https://pratyush.dev</text>' +
    '<rect x="24" y="42" width="128" height="154" fill="#14202B"/>' +
    bar(34, 54, 46, 6, '#F6DC9A', 0) + bar(44, 68, 90, 6, '#8FE0B0', 0.6) + bar(44, 82, 70, 6, '#8FB4CC', 0.9) +
    bar(34, 100, 58, 6, '#F6DC9A', 1.4) + bar(44, 114, 96, 6, '#8FE0B0', 1.8) + bar(44, 128, 62, 6, '#8FB4CC', 2.2) +
    bar(34, 146, 40, 6, '#F6DC9A', 2.7) + bar(44, 160, 82, 6, '#8FE0B0', 3) +
    '<rect class="cur" x="34" y="176" width="7" height="11" fill="#fff"/>' +
    bar(162, 50, 164, 14, '#1D5C58', 0.6) +
    bar(162, 72, 96, 10, '#24211D', 1.4) + bar(162, 88, 80, 5, '#B8B0A2', 1.6) + bar(162, 97, 88, 5, '#B8B0A2', 1.8) +
    bar(162, 108, 44, 13, '#C08F45', 2.2) +
    '<g class="s" style="animation-delay:2.4s" fill="none" stroke="#A9824C" stroke-width="2"><circle cx="298" cy="100" r="24"/><circle cx="298" cy="100" r="5"/><path d="M274 100h48M298 76v48M281 83l34 34M315 83l-34 34"/></g>' +
    bar(162, 134, 50, 34, '#8FB4CC', 3) + bar(219, 134, 50, 34, '#F6DC9A', 3.3) + bar(276, 134, 50, 34, '#8FE0B0', 3.6) +
    bar(162, 178, 164, 10, '#24211D', 4) +
    '<path d="M155 206h50l8 28h-66z" fill="#B8B0A2"/><rect x="112" y="234" width="136" height="9" rx="4" fill="#24211D"/>' +
    '</svg>';
  old.outerHTML = svg;
})();