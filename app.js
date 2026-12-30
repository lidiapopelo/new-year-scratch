(() => {
  const $ = id => document.getElementById(id);
  const card = $("card"), face = $("face"), foil = $("foil"), confetti = $("confetti");
  const ctx = foil.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const BRUSH = 26;        // радиус стирания, px
  const OPEN_AT = 0.55;    // доля стёртой площади для автораскрытия
  const COLS = 20, ROWS = 26;

  let picked = false, revealed = false, last = null;
  let pointer = null, cells = new Set(), width = 0, height = 0;
  let frame = 0;

  const pick = list => list[Math.floor(Math.random() * list.length)];

  function drawFoil() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = card.clientWidth;
    height = card.clientHeight;
    foil.width = Math.round(width * scale);
    foil.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const metal = ctx.createLinearGradient(0, 0, width, height);
    [[0, "#aeb8c6"], [.25, "#e9eef4"], [.5, "#b3bdca"], [.75, "#f1f4f8"], [1, "#a3aebd"]].forEach(([at, c]) => metal.addColorStop(at, c));
    ctx.fillStyle = metal;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(70, 86, 110, .2)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "24px system-ui, sans-serif";
    for (let y = 26, row = 0; y < height; y += 46, row++) {
      for (let x = row % 2 ? 48 : 22; x < width; x += 52) ctx.fillText("\u2744\uFE0E", x, y);
    }

    ctx.fillStyle = "#26354d";
    ctx.beginPath();
    ctx.ellipse(width / 2, height / 2, 118, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "700 26px system-ui, sans-serif";
    ctx.fillText("Потри меня", width / 2, height / 2 - 8);
    ctx.font = "15px system-ui, sans-serif";
    ctx.fillText("пальцем или мышью", width / 2, height / 2 + 19);
  }

  function choose() {
    if (picked) return;
    picked = true;
    // Повтор подряд выглядел бы как поломка, поэтому прошлую пару пропускаем
    let text, theme;
    do text = pick(GREETINGS); while (last && text === last.text);
    do theme = pick(THEMES); while (last && theme === last.theme);
    last = { text, theme };

    const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><g opacity=".09">${PATTERNS[theme.pattern](theme.ink)}</g></svg>`;
    face.style.background = `url("data:image/svg+xml,${encodeURIComponent(tile)}"), linear-gradient(160deg, ${theme.bg.join(", ")})`;
    face.style.color = theme.ink;
    face.style.fontFamily = FONTS[theme.font];
    face.querySelector("h2").style.color = theme.accent;
    $("art").innerHTML = `<svg viewBox="0 0 340 165" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${theme.art}</svg>`;
    $("greeting").textContent = text;
  }

  function reset() {
    picked = revealed = false;
    pointer = null;
    cells.clear();
    stopConfetti();
    card.classList.add("fresh");
    card.classList.remove("revealed");
    face.setAttribute("aria-hidden", "true");
    $("live").textContent = "";
    $("open").hidden = false;
    $("again").hidden = true;
    document.documentElement.style.removeProperty("--page");
    drawFoil();
    void foil.offsetWidth;
    card.classList.remove("fresh");
  }

  function reveal() {
    if (revealed) return;
    choose();
    revealed = true;
    pointer = null;
    const hadFocus = document.activeElement === $("open");
    card.classList.add("revealed");
    face.removeAttribute("aria-hidden");
    $("live").textContent = `С Новым 2027 годом! ${last.text}`;
    $("again").hidden = false;
    if (hadFocus) $("again").focus();
    $("open").hidden = true;
    document.documentElement.style.setProperty("--page", last.theme.page);
    if (!calm.matches) startConfetti();
  }

  function at(event) {
    const r = foil.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  }

  function mark({ x, y }) {
    const w = width / COLS, h = height / ROWS;
    for (let c = Math.max(0, Math.floor((x - BRUSH) / w)); c < COLS && c * w < x + BRUSH; c++) {
      for (let r = Math.max(0, Math.floor((y - BRUSH) / h)); r < ROWS && r * h < y + BRUSH; r++) {
        if (Math.hypot((c + .5) * w - x, (r + .5) * h - y) <= BRUSH) cells.add(r * COLS + c);
      }
    }
  }

  function scratch(from, to) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = BRUSH * 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x + .01, to.y);
    ctx.stroke();

    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 10));
    for (let i = 0; i <= steps; i++) {
      mark({ x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps });
    }
    if (cells.size / (COLS * ROWS) >= OPEN_AT) reveal();
  }

  foil.addEventListener("pointerdown", event => {
    if (revealed || pointer || event.button > 0) return;
    event.preventDefault();
    choose();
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
  addEventListener("resize", () => {
    // При изменении ширины фольга рисуется заново, выбранная карточка остаётся
    if (!revealed && card.clientWidth !== width) {
      pointer = null;
      cells.clear();
      drawFoil();
    }
  });

  reset();
})();
