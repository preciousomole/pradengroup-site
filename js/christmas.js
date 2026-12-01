/* Praden Hub festive season touches: a greeting banner, a string of lights under the header and gentle snow.
   Shows from 1 December to 6 January by itself, then switches off. Nothing else on the page changes. */
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!((m === 11) || (m === 0 && d <= 6))) return;
  var newYear = (m === 0);
  var css = [
    '.ph-xmas{position:relative;z-index:30;display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 48px 10px 16px;background:#163F35;color:#F5F8F6;font:600 15px/1.35 Figtree,system-ui,sans-serif;text-align:center}',
    '.ph-xmas b{color:#F2B84B;font-weight:700}',
    '.ph-xmas svg{flex:none}',
    '.ph-xmas button{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;border-radius:18px;background:transparent;color:#F5F8F6;font-size:22px;line-height:1;cursor:pointer}',
    '.ph-xmas button:hover{background:rgba(255,255,255,.12)}',
    '.ph-xmas button:focus-visible{outline:3px solid #F2B84B;outline-offset:2px}',
    'header.site-head{position:sticky}',
    'header.site-head::after{content:"";position:absolute;left:0;right:0;bottom:-7px;height:10px;pointer-events:none;background-image:radial-gradient(circle,#F2B84B 0 3.5px,transparent 4px),radial-gradient(circle,#3DA574 0 3.5px,transparent 4px),radial-gradient(circle,#D2503F 0 3.5px,transparent 4px);background-size:72px 10px;background-position:0 0,24px 0,48px 0;background-repeat:repeat-x}',
    '@media (prefers-reduced-motion:no-preference){header.site-head::after{animation:phTwinkle 2.4s ease-in-out infinite alternate}}',
    '@keyframes phTwinkle{from{opacity:.65}to{opacity:1}}',
    '.ph-snow{position:fixed;inset:0;pointer-events:none;z-index:15}',
    '@media (max-width:600px){.ph-xmas{font-size:14px;padding-right:44px}.ph-xmas svg{display:none}}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // the greeting banner, which a visitor can close for this visit
  var closed = false; try { closed = sessionStorage.getItem('ph-xmas-closed') === '1'; } catch (e) {}
  if (!closed) {
    var orn = function (c) { return '<svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true"><rect x="6" y="0" width="6" height="5" rx="1.5" fill="#F2B84B"/><circle cx="9" cy="13" r="8" fill="' + c + '"/><circle cx="6" cy="10" r="2" fill="#fff" opacity=".5"/></svg>'; };
    var bar = document.createElement('div');
    bar.className = 'ph-xmas'; bar.setAttribute('role', 'note');
    bar.innerHTML = orn('#F2B84B') + '<span>' + (newYear
      ? '<b>Happy New Year</b> from Praden Hub. Here’s to new opportunities in the year ahead.'
      : '<b>Season’s greetings</b> from Praden Hub. Wishing you a joyful December and a bright new year.') + '</span>' + orn('#3DA574') +
      '<button type="button" aria-label="Close the greeting">×</button>';
    bar.querySelector('button').addEventListener('click', function () { bar.remove(); try { sessionStorage.setItem('ph-xmas-closed', '1'); } catch (e) {} });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  // gentle snow, skipped for anyone who prefers less motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas'); cv.className = 'ph-snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [];
  function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener('resize', size);
  var count = W < 600 ? 28 : 55;
  for (var i = 0; i < count; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 2.6, s: 0.3 + Math.random() * 0.8, w: Math.random() * Math.PI * 2 });
  function dark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  var last = 0;
  function frame(ts) {
    var dt = Math.min(50, ts - (last || ts)); last = ts;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark() ? 'rgba(255,255,255,.75)' : 'rgba(31,110,86,.28)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s * dt * 0.06; f.w += dt * 0.0015; f.x += Math.sin(f.w) * 0.25;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!document.hidden) requestAnimationFrame(frame); else last = 0;
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) requestAnimationFrame(frame); });
  requestAnimationFrame(frame);
})();
