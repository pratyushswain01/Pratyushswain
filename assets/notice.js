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