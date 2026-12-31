(() => {
  const $ = id => document.getElementById(id);
  const card = $("card"), face = $("face"), foil = $("foil"), confetti = $("confetti");
  const trace = document.createElement("canvas");
  foil.append(trace);
  const ctx = trace.getContext("2d", { willReadFrequently: true });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const BRUSH = 26;        // радиус стирания, px
  const OPEN_AT = 0.5;

  let revealed = false, last = null;
  let pointer = null, areaFrame = 0, visiblePixels = 0;
  let frame = 0;

  const pick = list => list[Math.floor(Math.random() * list.length)];

  // Непрозрачный след закрывает рисунок. CSS-маски не перезагружаются при касании.
  function drawFoil() {
    cancelAnimationFrame(areaFrame);
    areaFrame = 0;
    trace.width = 400;
    trace.height = 500;
    const radius = trace.width * .06;
    visiblePixels = trace.width * trace.height - (4 - Math.PI) * radius ** 2;
    ctx.beginPath();
    ctx.roundRect(0, 0, trace.width, trace.height, radius);
    ctx.clip();
    ctx.lineCap = "round";
    ctx.strokeStyle = getComputedStyle(trace).color;
  }

  function checkArea() {
    areaFrame = 0;
    const pixels = ctx.getImageData(0, 0, trace.width, trace.height).data;
    let alpha = 0;
    for (let i = 3; i < pixels.length; i += 4) alpha += pixels[i];
    if (alpha >= 255 * visiblePixels * OPEN_AT) reveal();
  }

  function chooseCover() {
    let theme;
    do theme = pick(designs); while (last && theme === last.theme);
    last = { theme, text: last?.text };
    const [, bg, ink, art] = theme;
    card.style.setProperty("--bg", bg);
    card.style.setProperty("--ink", ink);
    const svg = '<svg viewBox="0 0 340 165" aria-hidden="true">' + art + '</svg>';
    $("cover-art").innerHTML = svg;
  }

  function reset() {
    revealed = false;
    pointer = null;
    $("art").replaceChildren();
    stopConfetti();
    card.classList.add("fresh");
    card.classList.remove("revealed");
    face.setAttribute("aria-hidden", "true");
    $("live").textContent = "";
    $("open").hidden = false;
    $("again").hidden = true;
    $("hint").hidden = false;
    $("greeting").textContent = "";
    chooseCover();
    drawFoil();
    void foil.offsetWidth;
    card.classList.remove("fresh");
  }

  function reveal() {
    if (revealed) return;
    cancelAnimationFrame(areaFrame);
    let text;
    do text = pick(GREETINGS); while (text === last.text);
    last.text = text;
    $("art").innerHTML = $("cover-art").innerHTML;
    $("greeting").textContent = text;
    revealed = true;
    pointer = null;
    const hadFocus = document.activeElement === $("open");
    card.classList.add("revealed");
    face.removeAttribute("aria-hidden");
    $("live").textContent = `С Новым 2027 годом! ${last.text}`;
    $("again").hidden = false;
    if (hadFocus) $("again").focus();
    $("open").hidden = true;
    $("hint").hidden = true;
    if (!calm.matches) startConfetti();
  }

  function at(event) {
    const r = foil.getBoundingClientRect();
    const scale = trace.width / r.width;
    return { x: (event.clientX - r.left) * scale, y: (event.clientY - r.top) * scale, scale };
  }

  function scratch(from, to) {
    ctx.lineWidth = BRUSH * 2 * to.scale;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x + .01, to.y);
    ctx.stroke();
    if (!areaFrame) areaFrame = requestAnimationFrame(checkArea);
  }

  foil.addEventListener("pointerdown", event => {
    if (revealed || pointer || event.button > 0) return;
    event.preventDefault();
    const p = at(event);
    pointer = { id: event.pointerId, ...p };
    try { foil.setPointerCapture(event.pointerId); } catch { /* указатель уже отпущен */ }
    scratch(p, p);
  });
  foil.addEventListener("pointermove", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const p = at(event), from = pointer;
    pointer = { id: event.pointerId, ...p };
    scratch(from, p);
  });
  const release = event => { if (pointer && pointer.id === event.pointerId) pointer = null; };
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
    const bits = Array.from({ length: 130 }, () => {
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 420;
      return { x: W / 2, y: H * .4, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260, s: 5 + Math.random() * 6, a, spin: Math.random() * 10 - 5, color: pick(colors) };
    });
    const start = performance.now();
    let before = start;
    frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(Math.max(now - before, 0) / 1000, .05), age = (now - start) / 1000;
      before = now;
      c.clearRect(0, 0, W, H);
      if (age > 3.2) return;
      c.globalAlpha = Math.max(0, Math.min(1, 3.2 - age));
      for (const b of bits) {
        b.vy += 620 * dt;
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
  addEventListener("resize", () => { pointer = null; });

  reset();
})();
