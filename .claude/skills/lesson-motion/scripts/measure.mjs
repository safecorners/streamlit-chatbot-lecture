// 시안마다 길이를 재고(durations.json) 정지 화면 12장을 뽑는다. node measure.mjs <시안 폴더> <그림 폴더> [시안 …]
// 길이 = 움직임이 끝나는 때 + 1.6초 머무름. 재고 나면 drafts.mjs를 다시 돌려야 길이가 들어간다(render.sh가 돌린다).
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const newest = (dir, sub) => {
  const c = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).map((d) => path.join(dir, d, sub(d))).filter((p) => fs.existsSync(p));
  return c.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
};
const pp = newest(path.join(os.homedir(), ".npm/_npx"), () => "node_modules/puppeteer");
const chrome = newest(path.join(os.homedir(), ".cache/puppeteer/chrome-headless-shell"), () => "chrome-headless-shell-mac-arm64/chrome-headless-shell");
if (!pp || !chrome) { console.error("puppeteer나 chrome-headless-shell이 없습니다. hyperframes를 한 번 돌리면 받아집니다."); process.exit(1); }
const [dir, out, ...only] = process.argv.slice(2);
if (!out) { console.error("쓰는 법: node measure.mjs <시안 폴더> <그림 폴더> [시안 …]"); process.exit(1); }
const info = JSON.parse(fs.readFileSync(path.join(dir, "drafts.json"), "utf8")), f = path.join(dir, "durations.json");
const D = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
fs.mkdirSync(out, { recursive: true });
const b = await createRequire(import.meta.url)(pp).launch({ executablePath: chrome, headless: true, protocolTimeout: 20000, args: ["--allow-file-access-from-files"] });
let bad = 0;
const one = async (k) => {
  const g = await b.newPage();
  g.on("pageerror", (e) => { bad = 1; console.log(k, "오류", e.message); });
  await g.setViewport({ width: 1920, height: info.height });
  await g.goto("file://" + path.resolve(dir, k, "index.html"), { waitUntil: "networkidle0" });
  const d = await g.evaluate(() => window.__timelines.main.duration());
  D[k] = Math.ceil((d + 1.6) * 10) / 10;
  console.log(k, D[k] + "초");
  for (let i = 0; i < 12; i++) {
    await g.evaluate((t) => { window.__timelines.main.seek(t); }, (d * i) / 11);
    await g.screenshot({ path: path.join(out, `${k}-${String(i).padStart(2, "0")}.jpg`), type: "jpeg", quality: 80 });
  }
  await g.close();
};
const q = only.length ? only : Object.keys(info.drafts);
await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(q.shift()); }));
await b.close();
fs.writeFileSync(f, JSON.stringify(D, null, 1));
process.exit(bad);
