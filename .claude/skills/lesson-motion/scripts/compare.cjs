// 시안 영상을 한 pptx로 묶는다: 맨 앞 한눈에 비교, 그 뒤 시안마다 한 장(영상). node compare.cjs <시안 폴더> [결과.pptx] [시안 …]
const fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const REPO = path.resolve(__dirname, "../../../.."), P = path.join(REPO, "docs/slides/pptx");
const { createDeck } = require(path.join(P, "lib.js")), { T0 } = require(path.join(P, "sections/area.js"));
const { overview } = require("../../lesson-slide-review/scripts/overview.js");
const [dirArg, outArg, ...only] = process.argv.slice(2), dir = path.resolve(dirArg);
const info = JSON.parse(fs.readFileSync(path.join(dir, "drafts.json"), "utf8"));
const ks = Object.keys(info.drafts).filter((k) => !only.length || only.includes(k));
const label = `${info.page} 모션 시안 ${ks.length}개`.trim(), out = path.resolve(outArg || path.join(dir, "out", `${label}.pptx`));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "motion-cmp-")), mp4 = (k) => path.join(dir, "out", `${k}.mp4`);
const sec = (k) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4(k)]).toString());
const shot = (k, t, name) => { const f = path.join(tmp, `${k}-${name}.png`); execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(t), "-i", mp4(k), "-frames:v", "1", f]); return f; };
const d = createDeck({ title: label }), { M } = d, ratio = info.height / 1920;
d.pres.addSection({ title: "시안" });
const items = ks.map((k) => ({ key: k.toUpperCase(), ...info.drafts[k], sec: sec(k), k }));
overview(d, { kicker: label, title: `${info.title}: 한눈에 보기`, ratio, items: items.map((v) => ({ ...v, img: shot(v.k, v.at ?? v.sec * 0.7, "mid") })) });
for (const v of items) {
  const s = d.slide(v.key, "CONTENT", "시안");
  d.header(s, { kicker: `시안 ${v.key} · ${v.name}`, title: info.title });
  d.video(s, { file: mp4(v.k), cover: shot(v.k, 0, "first"), x: M.L, y: T0, w: M.W, h: M.W * ratio, sec: v.sec, name: `시안 ${v.key}`, alt: `시안 ${v.key} ${v.name}` });
  s.addNotes(`시안 ${v.key} ${v.name}, ${v.sec.toFixed(1)}초, 소리 없음. ${v.desc} 발표 화면에서 다음 키를 누르면 재생된다.`);
}
const t = path.join(tmp, "deck.pptx"); // save가 옆에 sections 폴더를 만들므로 임시 폴더에 저장하고 옮긴다
d.save(t).then(() => { fs.copyFileSync(t, out); fs.rmSync(tmp, { recursive: true }); console.log(out); });
