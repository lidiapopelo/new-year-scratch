(() => {
  const $ = id => document.getElementById(id);
  const card = $("card"), face = $("face"), foil = $("foil"), confetti = $("confetti");
  const trace = document.createElement("canvas");
  const strokes = $("strokes");
  let path = "";
  const ctx = trace.getContext("2d", { willReadFrequently: true });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const BRUSH = 26;        // радиус стирания, px
  const OPEN_AT = 0.5;

  let revealed = false, last = null;
  // Последняя точка каждого касания в координатах карточки не зависит от resize.
  const pointers = new Map();
  let areaFrame = 0, visiblePixels = 0;
  let frame = 0;

  const pick = list => list[Math.floor(Math.random() * list.length)];

  // SVG открывает поздравление по следу. Canvas только измеряет площадь в сетке 400×500.
  function drawFoil() {
    cancelAnimationFrame(areaFrame);
    areaFrame = 0;
    path = "";
    strokes.removeAttribute("d");
    trace.width = 400;
    trace.height = 500;
    const radius = trace.width * .06;
    visiblePixels = trace.width * trace.height - (4 - Math.PI) * radius ** 2;
    ctx.beginPath();
    ctx.roundRect(0, 0, trace.width, trace.height, radius);
    ctx.clip();
  }

  function checkArea() {
    areaFrame = 0;
    const pixels = ctx.getImageData(0, 0, trace.width, trace.height).data;
    let alpha = 0;
    for (let i = 3; i < pixels.length; i += 4) alpha += pixels[i];
    if (alpha >= 255 * visiblePixels * OPEN_AT) reveal();
    else strokes.setAttribute("d", path);
  }

  function chooseCover() {
    let theme;
    do theme = pick(designs); while (last && theme === last.theme);
    last = { theme, text: last?.text };
    const [, bg, ink, art] = theme;
    card.style.setProperty("--bg", bg);
    card.style.setProperty("--ink", ink);
    const svg = '<svg viewBox="0 0 340 165" aria-hidden="true">' + art + '</svg>';
    $("cover-art").innerHTML = $("art").innerHTML = svg;
    let text;
    do text = pick(GREETINGS); while (text === last.text);
    last.text = text;
    $("greeting").textContent = text;
  }

  function reset() {
    revealed = false;
    pointers.clear();
    stopConfetti();
    card.classList.add("fresh");
    card.classList.remove("revealed");
    face.setAttribute("aria-hidden", "true");
    $("live").textContent = "";
    $("open").hidden = false;
    $("again").hidden = true;
    $("hint").hidden = false;
    chooseCover();
    drawFoil();
    void foil.offsetWidth;
    card.classList.remove("fresh");
  }

  function reveal() {
    if (revealed) return;
    cancelAnimationFrame(areaFrame);
    revealed = true;
    pointers.clear();
    const hadFocus = document.activeElement === $("open");
    card.classList.add("revealed");
    face.removeAttribute("aria-hidden");
    $("live").textContent = `С Новым 2027 годом! ${last.text}`;
    $("again").hidden = false;
    if (hadFocus) $("again").focus();
    $("open").hidden = true;
    $("hint").hidden = true;
    if (!calm.matches) startConfetti();
    window.ym?.(116582515, "reachGoal", "card_open", { theme: last.theme[0] });
  }

  function at(event) {
    const r = foil.getBoundingClientRect();
    const scale = trace.width / r.width;
    return { x: (event.clientX - r.left) * scale, y: (event.clientY - r.top) * scale, scale };
  }

  function scratch(from, to) {
    // Одинаковое направление контуров сохраняет пересечения и повторные штрихи.
    const r = BRUSH * to.scale;
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const dx = Math.sin(angle) * r, dy = -Math.cos(angle) * r;
    const point = (p, sign) => `${(p.x + sign * dx).toFixed(2)} ${(p.y + sign * dy).toFixed(2)}`;
    const arc = `A${r} ${r} 0 0 1 `;
    const segment = `M${point(from, 1)}L${point(to, 1)}${arc}${point(to, -1)}L${point(from, -1)}${arc}${point(from, 1)}Z`;
    path += segment;
    ctx.fill(new Path2D(segment));
    if (!areaFrame) areaFrame = requestAnimationFrame(checkArea);
  }

  foil.addEventListener("pointerdown", event => {
    if (revealed || event.button > 0) return;
    event.preventDefault();
    const p = at(event);
    pointers.set(event.pointerId, p);
    try { foil.setPointerCapture(event.pointerId); } catch { /* указатель уже отпущен */ }
    scratch(p, p);
  });
  foil.addEventListener("pointermove", event => {
    const from = pointers.get(event.pointerId);
    if (!from) return;
    const p = at(event);
    pointers.set(event.pointerId, p);
    scratch(from, p);
  });
  const release = event => pointers.delete(event.pointerId);
  foil.addEventListener("pointerup", release);
  foil.addEventListener("pointercancel", release);
  foil.addEventListener("lostpointercapture", release);

  function stopConfetti() {
    cancelAnimationFrame(frame);
    confetti.width = confetti.width;
  }

  function startConfetti() {
    stopConfetti();
    const c = confetti.getContext("2d");
    const W = confetti.width = innerWidth, H = confetti.height = innerHeight;
    const colors = ["#ff5d6c", "#ffd15c", "#6fd3ff", "#8ee07f", "#c79bff", "#ffffff"];
    const bits = Array.from({ length: 144 }, (_, i) => {
      const burst = Math.floor(i / 48);
      const a = i * Math.PI / 12, v = (i % 48 < 24 ? 180 : 340) * Math.min(1, W / 600);
      return { x: W * [.5, .22, .78][burst], y: H * [.32, .46, .4][burst],
        delay: burst * .23, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 65,
        s: 5 + Math.random() * 6, a, spin: Math.random() * 10 - 5, color: pick(colors) };
    });
    const start = performance.now();
    let before = start;
    frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(Math.max(now - before, 0) / 1000, .05), age = (now - start) / 1000;
      before = now;
      c.clearRect(0, 0, W, H);
      if (age > 2) return;
      for (const b of bits) {
        if (age < b.delay) continue;
        c.globalAlpha = Math.max(0, Math.min(1, 1.5 - age + b.delay));
        b.vy += 300 * dt;
        b.vx *= 1 - .8 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.spin * dt;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.a);
        c.fillStyle = b.color;
        c.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
        c.restore();
      }
      frame = requestAnimationFrame(tick);
    });
  }

  $("open").addEventListener("click", reveal);
  $("again").addEventListener("click", () => {
    const hadFocus = document.activeElement === $("again");
    reset();
    if (hadFocus) $("open").focus({ preventScroll: true });
  });
  addEventListener("blur", () => pointers.clear());

  reset();
})();
