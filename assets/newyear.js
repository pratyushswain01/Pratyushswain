(function () {
  var test = new URLSearchParams(location.search).get('nydate');
  var offset = test ? new Date(test).getTime() - Date.now() : 0;
  function now() { return new Date(Date.now() + (offset || 0)); }
  var d = now(), m = d.getMonth();
  if (m !== 11 && m !== 0) return;              // shows in December and January only
  var year = m === 11 ? d.getFullYear() + 1 : d.getFullYear();
  var midnight = new Date(year, 0, 1).getTime();

  var css = document.createElement('style');
  css.textContent = '#ny{text-align:center;padding:14px 16px;background:linear-gradient(100deg,#14202B,#1D5C58,#14202B);color:#F6DC9A;font:clamp(20px,4vw,32px) Marcellus,serif}' +
    '#ny small{display:block;font:14px Mukta,sans-serif;color:#FBF9F4}' +
    '#nysnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}' +
    '#nybtn{position:fixed;right:18px;bottom:76px;z-index:6;border:1px solid #A9824C;border-radius:20px;background:#fffdf9;color:#24211D;padding:6px 12px;cursor:pointer}' +
    '.brand img{filter:drop-shadow(0 0 4px #e0b866);transition:transform .6s}.brand:hover img{transform:rotate(-8deg) scale(1.12)}';
  document.head.appendChild(css);

  var banner = document.createElement('div'); banner.id = 'ny'; banner.setAttribute('role', 'status');
  var head = document.querySelector('header');
  if (head) head.insertAdjacentElement('afterend', banner); else document.body.prepend(banner);

  var cv = document.createElement('canvas'); cv.id = 'nysnow'; cv.setAttribute('aria-hidden', 'true');
  var btn = document.createElement('button'); btn.id = 'nybtn';
  document.body.append(cv, btn);
  var c = cv.getContext('2d'), W, H, flakes = [], sparks = [], wind = 0, aim = 0, last = 0, raf = 0;
  var on = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
    var r = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
    flakes = [];
    for (var i = 0, n = Math.min(170, W / 8); i < n; i++) {
      var z = Math.random();
      flakes.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: 1 + z * z * 4, p: Math.random() * 6.3, a: 0 });
    }
  }
  function crystal(f) {
    c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.beginPath();
    for (var i = 0; i < 3; i++) { c.rotate(Math.PI / 3); c.moveTo(-f.r * 1.8, 0); c.lineTo(f.r * 1.8, 0); }
    c.stroke(); c.restore();
  }
  function burst() {
    if (!on) return;
    for (var k = 0; k < 5; k++) setTimeout(function () {
      var x = W * (.15 + Math.random() * .7), y = H * (.15 + Math.random() * .35);
      var col = ['#C08F45', '#1D5C58', '#D9534F', '#6C63C9'][Math.floor(Math.random() * 4)];
      for (var i = 0; i < 60; i++) {
        var a = i / 60 * 6.283, s = 60 + Math.random() * 130;
        sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1.4, col: col });
      }
    }, k * 450);
  }
  function draw(t) {
    var dt = Math.min((t - last) / 1000, .05) || 0; last = t; wind += (aim - wind) * dt;
    c.clearRect(0, 0, W, H); c.lineWidth = 1.2;
    flakes.forEach(function (f) {
      f.y += (20 + f.z * 65) * dt; f.p += dt; f.a += dt * .6;
      f.x += (Math.sin(f.p) * 14 + wind * f.z) * dt;
      if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
      f.x = (f.x + W) % W;
      c.globalAlpha = .45 + f.z * .5;
      c.fillStyle = c.strokeStyle = '#8FB4CC';     // icy blue, visible on your cream background
      if (f.z > .82) crystal(f); else { c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill(); }
    });
    sparks = sparks.filter(function (s) { return (s.life -= dt) > 0; });
    sparks.forEach(function (s) {
      s.vy += 70 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      c.globalAlpha = Math.min(1, s.life); c.fillStyle = s.col; c.fillRect(s.x, s.y, 3, 3);
    });
    raf = requestAnimationFrame(draw);
  }
  function play() {
    cancelAnimationFrame(raf); btn.textContent = on ? 'Stop snow' : 'Let it snow';
    cv.hidden = !on; if (on) raf = requestAnimationFrame(draw);
  }
  var arrived = null;
  function greet() {
    var left = midnight - now().getTime(), here = left <= 0;
    var s = Math.max(0, Math.floor(left / 1000));
    var sel = document.getElementById('siteLanguage');
    var W = {
      en: [here ? 'Happy New Year ' + year + '!' : 'Happy New Year ' + year + ' in advance!', 'Wishing you a bright and joyful year.', 'to go'],
      hi: [here ? '\u0928\u0935 \u0935\u0930\u094d\u0937 ' + year + ' \u0915\u0940 \u0936\u0941\u092d\u0915\u093e\u092e\u0928\u093e\u090f\u0901!' : '\u0928\u0935 \u0935\u0930\u094d\u0937 ' + year + ' \u0915\u0940 \u0905\u0917\u094d\u0930\u093f\u092e \u0936\u0941\u092d\u0915\u093e\u092e\u0928\u093e\u090f\u0901!', '\u0906\u092a\u0915\u093e \u0935\u0930\u094d\u0937 \u092e\u0902\u0917\u0932\u092e\u092f \u0939\u094b\u0964', '\u092c\u093e\u0915\u0940'],
      or: [here ? '\u0b28\u0b42\u0b24\u0b28 \u0b2c\u0b30\u0b4d\u0b37 ' + year + ' \u0b30 \u0b36\u0b41\u0b2d\u0b47\u0b1a\u0b4d\u0b1b\u0b3e!' : '\u0b28\u0b42\u0b24\u0b28 \u0b2c\u0b30\u0b4d\u0b37 ' + year + ' \u0b30 \u0b05\u0b17\u0b4d\u0b30\u0b40\u0b2e \u0b36\u0b41\u0b2d\u0b47\u0b1a\u0b4d\u0b1b\u0b3e!', '\u0b06\u0b2a\u0b23\u0b19\u0b4d\u0b15 \u0b2c\u0b30\u0b4d\u0b37 \u0b06\u0b28\u0b28\u0b4d\u0b26\u0b2e\u0b5f \u0b39\u0b47\u0b09\u0964', '\u0b2c\u0b3e\u0b15\u0b3f']
    }[sel ? sel.value : 'en'];
    banner.className = 'notranslate'; banner.setAttribute('translate', 'no');
    banner.textContent = W[0];
    var sub = document.createElement('small');
    sub.textContent = here ? W[1] :
      Math.floor(s / 86400) + 'd ' + Math.floor(s / 3600) % 24 + 'h ' + Math.floor(s / 60) % 60 + 'm ' + s % 60 + 's ' + W[2];
    banner.appendChild(sub);
    if (here && arrived !== true) burst();
    arrived = here;
  }
  btn.onclick = function () { on = !on; play(); };
  addEventListener('resize', size);
  addEventListener('pointermove', function (e) { aim = (e.clientX / W - .5) * 90; });
  size(); play(); greet(); setInterval(greet, 1000);
})();