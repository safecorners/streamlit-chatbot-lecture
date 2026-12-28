/**
 * 비교 pptx 맨 앞의 "한눈에 비교" 쪽. 시안 스크립트와 lesson-motion의 compare.cjs가 함께 쓴다.
 * overview(d, { kicker, title, items: [{ key: "A", name, desc, img }], ratio })  ratio = 그림 높이 ÷ 너비(슬라이드 전체는 0.5625)
 */
const path = require("path");
const P = path.resolve(__dirname, "../../../../docs/slides/pptx");
const { SANS } = require(path.join(P, "lib.js"));
const { T0, B } = require(path.join(P, "sections/area.js"));

exports.overview = (d, { kicker, title, items, ratio = 0.5625 }) => {
  const { M, HEX } = d, n = items.length;
  const cols = n <= 4 && n !== 3 ? 2 : n <= 6 ? 3 : 4, rows = Math.ceil(n / cols), step = (B - T0) / rows, big = rows < 3;
  const cap = big ? 0.74 : 0.36; // 세 줄이면 설명 줄은 뺀다
  const w = Math.min((M.W - 0.3 * (cols - 1)) / cols, (step - cap - 0.1) / ratio), h = w * ratio, gx = cols > 1 ? (M.W - w * cols) / (cols - 1) : 0;
  const s = d.slide("전체", "CONTENT", "시안");
  d.header(s, { kicker, title });
  const run = (text, size, color, bold) => ({ text, options: { fontSize: size, fontFace: SANS, bold, color } });
  items.forEach((v, i) => {
    const x = M.L + (i % cols) * (w + gx), y = T0 + 0.05 + Math.floor(i / cols) * step, tw = w + Math.max(0, gx - 0.15);
    d.box(s, { x: x - 0.015, y: y - 0.015, w: w + 0.03, h: h + 0.03, line: HEX.borderStrong, radius: 0 });
    s.addImage({ path: v.img, altText: `시안 ${v.key} ${v.name}`, x, y, w, h });
    d.txt(s, [{ t: [run(`${v.key}  `, big ? 15 : 12, HEX.crimson, true), run(v.name, big ? 15 : 12, HEX.ink, true)] }], { x, y: y + h + 0.05, w: tw, h: 0.32, valign: "middle", wrap: false, lh: 1.0 });
    if (big && v.desc) d.txt(s, [{ t: [run(v.desc, 11.5, HEX.slate, false)] }], { x, y: y + h + 0.37, w: tw, h: 0.3, valign: "middle", wrap: false, lh: 1.0 });
  });
  return s;
};
