// Иллюстрации рисуются в поле 340x165. Все SVG собраны вручную, внешних файлов нет.
const dot = (x, y, r, c, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const box = (x, y, w, h, c, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const shape = (d, c, extra = "") => `<path d="${d}" fill="${c}" ${extra}/>`;
const line = (d, c, w = 3, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sky = c => box(0, 0, 340, 165, c);
const ground = c => shape("M0 138Q85 118 170 134T340 128V165H0z", c);
const snow = (c = "#fff", n = 26) => Array.from({ length: n }, (_, i) => dot((i * 67 + 13) % 340, (i * 41 + 9) % 132, 1 + i % 3 * .7, c, 'opacity=".8"')).join("");
const tree = (x, y, s, c, trunk = "#6b4329") =>
  `<g transform="translate(${x} ${y}) scale(${s})">${box(-4, -10, 8, 12, trunk)}${shape("M0-100 20-66H-20zM0-80 28-38H-28zM0-56 36-8H-36z", c)}</g>`;
const star = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10 3-3 10-3 4 2 6 9 0 5-6 9-4 2-10-3-3-3z" fill="${c}"/>`;
const flake = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 60, 120].map(a =>
  `<g transform="rotate(${a})">${line("M0-20V20M-5-17 0-11 5-17M-5 17 0 11 5 17", c, 2.5)}</g>`).join("")}</g>`;
const gift = (x, y, w, h, c, ribbon) => box(x, y, w, h, c, 3) + box(x + w / 2 - 4, y, 8, h, ribbon) +
  line(`M${x + w / 2} ${y}q-20-20-20-5 0 7 20 5 20 2 20-5 0-15-20 5`, ribbon, 4);
const bauble = (x, y, r, c, thread = "#d9b45b") => line(`M${x} 0V${y - r}`, thread, 1.5) + box(x - 4, y - r - 5, 8, 7, thread, 1) +
  dot(x, y, r, c) + dot(x - r * .35, y - r * .35, r * .2, "#fff", 'opacity=".6"');
const burst = (x, y, r, c) => Array.from({ length: 12 }, (_, i) => {
  const a = i * Math.PI / 6, p = k => `${(x + Math.cos(a) * r * k).toFixed(1)} ${(y + Math.sin(a) * r * k).toFixed(1)}`;
  return line(`M${p(.35)}L${p(1)}`, c, 2.5);
}).join("");
const mandarin = (x, y, r) => dot(x, y, r, "#f58a1f") + dot(x - r * .3, y - r * .35, r * .18, "#ffc27a") +
  shape(`M${x} ${y - r}q${r * .2}-${r * .6} ${r * .9}-${r * .5}-${r * .2} ${r * .6}-${r * .9} ${r * .5}z`, "#2f8f4e");
const lights = (y, colors) => line(`M0 ${y}Q85 ${y + 44} 170 ${y + 8}T340 ${y}`, "#8fb09c", 2.5) +
  [[20, 9], [60, 19], [102, 21], [144, 14], [190, 3], [232, -8], [275, -11], [316, -6]].map(([x, d], i) =>
    `<ellipse cx="${x}" cy="${y + d + 9}" rx="6" ry="9" fill="${colors[i % colors.length]}"/>`).join("");

// Фоновый узор карточки
const PATTERNS = {
  dots: c => dot(10, 10, 2.5, c) + dot(30, 30, 2.5, c),
  snow: c => flake(20, 20, .45, c),
  stripes: c => line("M-5 25 25-5M15 45 45 15", c, 5),
  stars: c => star(12, 12, .55, c) + star(31, 30, .35, c),
  zigzag: c => line("M0 14 10 4 20 14 30 4 40 14M0 34 10 24 20 34 30 24 40 34", c, 2),
  waves: c => line("M0 10q10-10 20 0t20 0M0 30q10-10 20 0t20 0", c, 2),
  grid: c => line("M20 0V40M0 20H40", c, 1.5),
  cross: c => line("M10 6v8M6 10h8M30 26v8M26 30h8", c, 2)
};

const FONTS = {
  sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  round: '"Arial Rounded MT Bold", "Trebuchet MS", Verdana, sans-serif',
  mono: '"Courier New", Courier, monospace',
  book: '"Palatino Linotype", Palatino, "Book Antiqua", serif'
};

// bg: два цвета градиента, ink: текст, accent: заголовок, page: фон страницы
const THEMES = [
  { name: "Зимний лес", bg: ["#eef6f5", "#d5e8e6"], ink: "#17393a", accent: "#17604f", page: "#1d4a4a", font: "serif", pattern: "snow",
    art: sky("#8fc3cf") + dot(270, 38, 20, "#fff4cf") + [30, 88, 250, 312].map((x, i) => tree(x, 140, .8 + i % 2 * .25, "#3f8276")).join("") + tree(165, 150, 1.25, "#1e5b4c") + ground("#fff") + snow() },
  { name: "Мандарины", bg: ["#fff4df", "#ffe3b8"], ink: "#4d2a0c", accent: "#a84300", page: "#a3480d", font: "round", pattern: "dots",
    art: sky("#ffd08a") + ground("#fff1d6") + mandarin(95, 118, 28) + mandarin(215, 120, 30) + mandarin(155, 112, 36) + mandarin(275, 132, 20) + mandarin(38, 134, 18) },
  { name: "Гирлянда", bg: ["#1f3b30", "#152a22"], ink: "#f5f1df", accent: "#ffd66b", page: "#0e1d17", font: "sans", pattern: "dots",
    art: sky("#25483a") + lights(12, ["#ff6b5e", "#ffd15c", "#6fd3ff", "#8ee07f"]) + lights(58, ["#ffd15c", "#ff8ad0", "#8ee07f", "#ff6b5e"]) + lights(104, ["#6fd3ff", "#ff6b5e", "#ffd15c", "#c79bff"]) },
  { name: "Северное сияние", bg: ["#10264a", "#0b1a35"], ink: "#e8f5ff", accent: "#7ff0c4", page: "#081327", font: "sans", pattern: "stars",
    art: sky("#0b1d3d") + shape("M0 70Q80 10 160 60T340 25V80Q250 60 170 105T0 115z", "#3fe0a4", 'opacity=".5"') + shape("M0 45Q90 5 180 40T340 5V40Q250 30 170 70T0 85z", "#9a7bff", 'opacity=".45"') + snow("#fff", 20) + shape("M0 165 60 105 105 140 170 92 235 142 285 110 340 150V165z", "#dcebfa") },
  { name: "Ретро-открытка", bg: ["#f8ecd2", "#efdcb4"], ink: "#4a2b20", accent: "#a92b22", page: "#7c2b24", font: "book", pattern: "stripes",
    art: sky("#c83c2f") + Array.from({ length: 9 }, (_, i) => shape(`M170 165 ${i * 42 - 20}-10h21z`, "#e9a23b", 'opacity=".55"')).join("") + dot(170, 88, 58, "#f8ecd2") + dot(170, 88, 50, "#286b72") + flake(170, 88, 1.8, "#f8ecd2") },
  { name: "Ночной город", bg: ["#262b52", "#191d3b"], ink: "#f2f0ff", accent: "#ffcf70", page: "#10132a", font: "sans", pattern: "grid",
    art: sky("#30386f") + dot(280, 34, 17, "#ffeeb8") + snow("#fff", 18) + [[0, 75, 48], [50, 50, 42], [94, 88, 50], [146, 36, 44], [192, 70, 52], [246, 92, 42], [290, 62, 50]].map(([x, y, w], n) => box(x, y, w, 165 - y, n % 2 ? "#141832" : "#1c2145") + Array.from({ length: 12 }, (_, i) => (i + n) % 3 ? box(x + 7 + i % 3 * 13, y + 10 + Math.floor(i / 3) * 18, 7, 9, "#ffd675") : "").join("")).join("") },
  { name: "Снеговик", bg: ["#eaf4ff", "#cfe4fb"], ink: "#17355c", accent: "#b8322a", page: "#2b5f98", font: "round", pattern: "snow",
    art: sky("#7db6e8") + ground("#fff") + dot(170, 124, 34, "#fff") + dot(170, 74, 24, "#fff") + box(150, 32, 40, 24, "#27364f", 3) + box(142, 52, 56, 6, "#27364f", 3) + dot(162, 70, 3, "#27364f") + dot(178, 70, 3, "#27364f") + shape("M170 76 196 81 170 84z", "#f58a1f") + line("M150 94Q170 104 190 94L198 118", "#d8382e", 8) + dot(170, 120, 3, "#27364f") + dot(170, 134, 3, "#27364f") + line("M138 114 106 94M202 114 234 90", "#6b4329", 4) + snow() },
  { name: "Гора подарков", bg: ["#fff0f3", "#ffd9e1"], ink: "#54192b", accent: "#b01c46", page: "#8c1d40", font: "round", pattern: "stripes",
    art: sky("#f7a8b8") + box(0, 148, 340, 17, "#fff0f3") + gift(35, 92, 64, 56, "#7b4bb7", "#ffd15c") + gift(108, 62, 76, 86, "#d92f55", "#fff") + gift(194, 100, 54, 48, "#248f8d", "#ffd15c") + gift(256, 78, 50, 70, "#f2a62b", "#b01c46") },
  { name: "Кот в коробке", bg: ["#f5eee6", "#e6d7c5"], ink: "#40291a", accent: "#8a4316", page: "#6d4527", font: "round", pattern: "cross",
    art: sky("#a7c7bd") + shape("M130 98V48l16 16h48l16-16v50z", "#59606d") + dot(155, 80, 6, "#ffe37a") + dot(185, 80, 6, "#ffe37a") + box(153.5, 75, 3, 10, "#222") + box(183.5, 75, 3, 10, "#222") + shape("M166 88h8l-4 5z", "#f39aa5") + line("M146 91 124 88M146 95 125 98M194 91 216 88M194 95 215 98", "#fff", 1.5) + box(95, 98, 150, 58, "#c58d55") + shape("M95 98 70 114 95 122zM245 98 270 114 245 122z", "#dba96f") + star(170, 127, 1.4, "#d8382e") + tree(300, 156, .85, "#2c7a58") + tree(38, 156, .7, "#2c7a58") },
  { name: "Пряничный домик", bg: ["#fbeadb", "#f3d2b5"], ink: "#4c2312", accent: "#9d2f22", page: "#7a3d20", font: "serif", pattern: "waves",
    art: sky("#f3b6a4") + ground("#fff") + box(112, 80, 116, 68, "#b56a35") + shape("M96 84 170 26 244 84z", "#8d4a22") + line("M96 84q9 12 18 0t18 0 18 0 18 0 18 0 18 0 18 0 20 0", "#fff", 5) + line("M100 80 170 27 240 80", "#fff", 4) + box(156, 104, 28, 44, "#6d3518", 12) + dot(178, 128, 2.5, "#ffd15c") + box(122, 98, 24, 22, "#ffe28a", 3) + box(194, 98, 24, 22, "#ffe28a", 3) + dot(170, 60, 8, "#e2445c") + [60, 280].map(x => line(`M${x} 146V94q0-14 12-14t12 14`, "#fff", 8) + line(`M${x} 146V94q0-14 12-14t12 14`, "#e2445c", 8, 'stroke-dasharray="7 13"')).join("") },
  { name: "Какао с зефиром", bg: ["#f6e9df", "#e7cfbf"], ink: "#3f2219", accent: "#8f2f3b", page: "#55302a", font: "serif", pattern: "dots",
    art: sky("#b96a5a") + box(0, 142, 340, 23, "#7b4334") + line("M222 84q38-4 34 22t-38 20", "#f7f1e8", 11) + shape("M114 68H226L216 144H124z", "#f7f1e8") + `<ellipse cx="170" cy="68" rx="56" ry="13" fill="#6a3826"/>` + box(136, 54, 24, 18, "#fff", 6) + box(162, 50, 24, 19, "#ffe3e6", 6) + box(186, 57, 20, 16, "#fff", 6) + shape("M170 126 150 106q-3-14 10-14 8 0 10 8 2-8 10-8 13 0 10 14z", "#d8485a") + line("M145 40q-10-10 0-20M172 36q-10-10 0-22M199 40q-10-10 0-20", "#fff", 3, 'opacity=".6"') },
  { name: "Варежки", bg: ["#f4f0fb", "#dfd5f1"], ink: "#35235a", accent: "#7b2c8c", page: "#4c367d", font: "round", pattern: "zigzag",
    art: sky("#a591d6") + snow() + line("M110 40Q170-5 230 40", "#fff", 3) + [[82, 1], [258, -1]].map(([x, d]) => `<g transform="translate(${x} 34) scale(${d} 1)">${shape("M6 22H58V88Q58 116 32 116T6 88z", "#d63b61") + shape("M56 58q26-20 30-4 2 12-30 34z", "#d63b61") + box(1, 6, 62, 20, "#fff", 8) + flake(32, 66, .95, "#fff")}</g>`).join("") },
  { name: "Символ года", bg: ["#eff7e6", "#d3e8c1"], ink: "#24401d", accent: "#9a3412", page: "#3d6632", font: "round", pattern: "waves",
    art: sky("#a5d4e6") + ground("#fff") + shape("M112 86Q112 66 140 68H208Q226 70 224 100V116H112z", "#fff8ee") + line("M124 110V148M142 112V148M198 112V148M214 110V148", "#e8dccb", 9) + shape("M204 84 214 40Q232 28 250 44L262 62Q256 74 240 70L226 96z", "#fff8ee") + line("M222 40Q216 16 196 20M234 36Q236 12 216 8", "#a47a4c", 6) + shape("M216 48 194 54 214 60z", "#e8cdb8") + dot(240, 50, 3, "#33271c") + shape("M244 70q8 14 2 22-10-6-10-20z", "#e8dccb") + line("M112 80 98 68", "#fff8ee", 9) + line("M210 82 230 90", "#d8382e", 8) + dot(222, 96, 6, "#ffd15c") + tree(52, 148, .95, "#2c7a58") + tree(305, 148, .7, "#2c7a58") },
  { name: "Космос", bg: ["#251a47", "#150f2d"], ink: "#f3ecff", accent: "#ff9ed2", page: "#0d0920", font: "sans", pattern: "stars",
    art: sky("#1b1338") + snow("#fff", 34) + dot(68, 104, 30, "#e88b5a") + line("M24 116Q68 122 114 90", "#ffd9a0", 5) + `<g transform="translate(200 82) rotate(38)">${shape("M-18 34Q-22-20 0-52 22-20 18 34z", "#f5f3ff") + shape("M-18 10-36 40-16 34zM18 10 36 40 16 34z", "#e2445c") + shape("M-10-30Q-4-46 0-52 4-46 10-30z", "#e2445c") + dot(0, -8, 9, "#6fd3ff") + shape("M-11 36H11L0 68z", "#ffb13d")}</g>` + star(292, 40, 1.3, "#ffd15c") + star(130, 32, .9, "#ffd15c") },
  { name: "Новогодний экспресс", bg: ["#eaf0ee", "#cfdcd8"], ink: "#1c3436", accent: "#a5281f", page: "#29494b", font: "book", pattern: "cross",
    art: sky("#7fa6b5") + tree(35, 140, .8, "#38685f") + tree(305, 140, .9, "#38685f") + ground("#fff") + box(48, 84, 84, 46, "#2c7a58", 5) + box(58, 94, 18, 16, "#ffe28a", 2) + box(82, 94, 18, 16, "#ffe28a", 2) + box(106, 94, 18, 16, "#ffe28a", 2) + line("M132 120H148", "#2a2f36", 5) + box(146, 66, 46, 64, "#b7332a", 4) + box(155, 76, 26, 20, "#ffe28a", 2) + box(140, 58, 58, 10, "#2a2f36", 4) + box(190, 90, 76, 40, "#b7332a", 8) + box(236, 62, 16, 30, "#2a2f36", 2) + shape("M264 112 288 134H264z", "#2a2f36") + [66, 112, 162, 206, 244].map(x => dot(x, 134, 12, "#2a2f36") + dot(x, 134, 5, "#ffd15c")).join("") + line("M0 148H340", "#59606d", 4) + dot(242, 46, 10, "#fff") + dot(222, 32, 13, "#fff") + dot(196, 20, 16, "#fff") },
  { name: "Великий оливье", bg: ["#f7f8e6", "#e5eac0"], ink: "#364015", accent: "#7a5200", page: "#5d6b22", font: "round", pattern: "dots",
    art: sky("#c9d777") + box(0, 140, 340, 25, "#fff") + Array.from({ length: 34 }, (_, i) => { const x = 104 + i * 37 % 132, y = 78 - Math.sqrt(Math.max(0, 1 - ((x - 170) / 74) ** 2)) * (12 + i * 7 % 30); return i % 3 ? box(x, y, 12, 12, ["#fff3c4", "#f58a1f", "#f4a7a0"][i % 4 % 3], 2, `transform="rotate(${i * 31} ${x + 6} ${y + 6})"`) : dot(x + 5, y + 6, 6, "#5da432"); }).join("") + shape("M84 78H256Q250 142 200 144H140Q90 142 84 78z", "#4f8fc0") + line("M98 98q12 12 24 0t24 0 24 0 24 0 24 0 24 0", "#fff", 4) + line("M250 74 292 24", "#9aa4ad", 7) },
  { name: "Пингвин на льду", bg: ["#e6f8fb", "#c1e8ef"], ink: "#0f3b48", accent: "#0d6074", page: "#176479", font: "sans", pattern: "snow",
    art: sky("#9cdbe8") + shape("M0 120 50 82 95 120 250 122 290 72 340 118V165H0z", "#d9f5fa") + `<ellipse cx="170" cy="150" rx="120" ry="13" fill="#7cc6d8"/>` + `<ellipse cx="170" cy="100" rx="33" ry="44" fill="#22303f"/><ellipse cx="170" cy="108" rx="22" ry="33" fill="#fff"/>` + dot(170, 60, 23, "#22303f") + dot(161, 60, 7, "#fff") + dot(179, 60, 7, "#fff") + dot(162, 61, 3, "#111") + dot(178, 61, 3, "#111") + shape("M163 68H177L170 77z", "#f58a1f") + line("M140 90 116 76M200 90 224 104", "#22303f", 10) + shape("M148 48Q170 14 192 48z", "#d8382e") + dot(170, 29, 7, "#fff") + box(145, 45, 50, 8, "#fff", 4) + line("M144 146H166M176 146H198", "#f58a1f", 7) + snow("#fff", 18) },
  { name: "Бабушкин свитер", bg: ["#8f2430", "#701a25"], ink: "#fff4e8", accent: "#ffdca0", page: "#4a1018", font: "mono", pattern: "zigzag",
    art: sky("#a32a38") + [8, 150].map(y => line("M0 " + (y + 8) + Array.from({ length: 17 }, (_, i) => ` L${i * 20 + 10} ${y}L${i * 20 + 20} ${y + 8}`).join(""), "#fff4e8", 4)).join("") + [57, 170, 283].map(x => flake(x, 82, 1.9, "#fff4e8")).join("") + [113, 227].map(x => tree(x, 122, .78, "#f0c069", "#f0c069")).join("") + Array.from({ length: 17 }, (_, i) => dot(i * 20 + 10, 34, 3, "#f0c069") + dot(i * 20 + 10, 134, 3, "#f0c069")).join("") },
  { name: "Диско", bg: ["#421a5e", "#2a0f40"], ink: "#fff0ff", accent: "#ffe066", page: "#1b082b", font: "sans", pattern: "grid",
    art: sky("#35124f") + shape("M170 70 0 0V60zM170 70 340 0V70zM170 70 40 165H120zM170 70 220 165H310z", "#ff6bd0", 'opacity=".28"') + line("M170 0V28", "#ccc", 3) + dot(170, 76, 48, "#b9c4e6") + line("M122 76H218M128 54H212M128 98H212M143 36H197M143 116H197M170 28V124M170 28Q122 76 170 124M170 28Q218 76 170 124", "#6f7bb0", 2) + box(150, 56, 12, 14, "#fff") + box(180, 80, 12, 13, "#ffe066") + box(148, 100, 11, 10, "#ff9ee2") + star(60, 112, 1.5, "#ffe066") + star(285, 104, 1.8, "#7cf0ff") + star(262, 30, 1, "#fff") + star(84, 28, 1, "#fff") },
  { name: "Восемь бит", bg: ["#14251c", "#0c1812"], ink: "#d8ffe2", accent: "#7dff9b", page: "#060d09", font: "mono", pattern: "grid",
    art: sky("#10202e") + `<g shape-rendering="crispEdges">` + [[1, 0], [3, 1], [5, 2], [3, 3], [5, 4], [7, 5], [5, 6], [7, 7], [9, 8]].map(([w, r]) => box(170 - w * 6, 28 + r * 12, w * 12, 12, r % 2 ? "#2fae5b" : "#3fd070")).join("") + box(164, 136, 12, 14, "#8a5a33") + box(164, 16, 12, 12, "#ffe066") + [[158, 64], [182, 88], [146, 100], [170, 112], [194, 124]].map(([x, y], i) => box(x, y, 12, 12, ["#ff5d5d", "#ffe066", "#6fc8ff"][i % 3])).join("") + box(0, 150, 340, 15, "#e8f6ff") + [[40, 40], [80, 90], [270, 50], [300, 110], [240, 20], [30, 120]].map(([x, y]) => box(x, y, 8, 8, "#fff")).join("") + [52, 268].map(x => box(x, 126, 24, 24, "#d8382e") + box(x + 9, 126, 6, 24, "#ffe066")).join("") + "</g>" },
  { name: "Ёлочные шары", bg: ["#faf4e6", "#ecdfc0"], ink: "#3b3013", accent: "#7a5a00", page: "#6b5a24", font: "book", pattern: "stars",
    art: sky("#2d5b4c") + bauble(48, 78, 24, "#d8485a") + bauble(110, 112, 28, "#e0b04a") + bauble(172, 66, 30, "#4b8fc2") + bauble(234, 114, 26, "#d8485a") + bauble(294, 74, 25, "#e0b04a") + star(110, 112, 1.3, "#fff") + flake(172, 66, .85, "#fff") + star(294, 74, 1.2, "#fff") + line("M0 2Q170 22 340 2", "#1b3e32", 14) },
  { name: "Морозное окно", bg: ["#f1f5fa", "#d7e2ef"], ink: "#22334b", accent: "#345b94", page: "#3a5377", font: "serif", pattern: "snow",
    art: sky("#6c4a38") + box(50, 8, 240, 136, "#1f3e70") + dot(238, 42, 15, "#fff0bd") + tree(105, 142, .75, "#5689a6") + tree(210, 142, .9, "#5689a6") + shape("M50 144V118Q110 104 170 124T290 116V144z", "#fff") + snow("#fff", 0) + flake(82, 36, .8, "#cfe6ff") + flake(142, 60, .6, "#cfe6ff") + flake(196, 32, .6, "#cfe6ff") + line("M170 8V144M50 74H290", "#f4ece2", 7) + line("M50 8H290V144H50z", "#f4ece2", 9) + box(36, 144, 268, 13, "#f4ece2", 3) },
  { name: "Салют", bg: ["#1b2140", "#11152b"], ink: "#fdf6e3", accent: "#ffb86b", page: "#090c1b", font: "serif", pattern: "cross",
    art: sky("#141a38") + burst(85, 58, 42, "#ff6b7d") + burst(85, 58, 22, "#ffd15c") + burst(215, 46, 36, "#6fd3ff") + burst(215, 46, 18, "#fff") + burst(285, 92, 30, "#8ee07f") + burst(155, 100, 26, "#ffb13d") + shape("M0 165V142H40V130H70V148H120V136H150V150H210V134H236V146H290V132H340V165z", "#070a18") },
  { name: "Новый год у моря", bg: ["#fff6e0", "#ffe2bd"], ink: "#4a2c1a", accent: "#0b6570", page: "#0f7480", font: "round", pattern: "waves",
    art: sky("#ffc58f") + dot(246, 80, 30, "#ff7e5f") + box(0, 88, 340, 50, "#28a5ad") + line("M20 104q10-7 20 0t20 0M210 112q10-7 20 0t20 0M280 100q10-7 20 0", "#fff", 2.5) + shape("M0 140Q120 112 340 138V165H0z", "#f8dfa8") + line("M112 142Q126 92 112 48", "#8a5a33", 9) + line("M112 48Q82 26 58 50M112 48Q88 48 74 76M112 48Q142 22 168 48M112 48Q138 48 150 76M112 48Q112 26 128 12", "#23855a", 9) + [[118, 66], [121, 84], [120, 102], [117, 120]].map(([x, y], i) => dot(x, y, 5, ["#ff4d5e", "#ffe066", "#6fd3ff"][i % 3])).join("") + shape("M196 140Q218 104 240 140z", "#d8382e") + dot(218, 118, 7, "#fff") + box(190, 136, 56, 9, "#fff", 4) }
];

if (typeof module !== "undefined") module.exports = { THEMES, PATTERNS, FONTS };
