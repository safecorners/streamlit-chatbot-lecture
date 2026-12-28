// 모션 도해 시안의 공통 부분: 글꼴·색·움직임 도우미·폴더 만들기. 장면(html, css, js)만 시안 폴더의 drafts.mjs에 쓴다.
import fs from "node:fs";
import path from "node:path";
const ASSETS = path.join(import.meta.dirname, "../assets");

const css = (h) => `
@font-face{font-family:"Pretendard";src:url("assets/fonts/Pretendard-Regular.otf") format("opentype");font-weight:400}
@font-face{font-family:"Pretendard";src:url("assets/fonts/Pretendard-SemiBold.otf") format("opentype");font-weight:600}
@font-face{font-family:"Pretendard";src:url("assets/fonts/Pretendard-Bold.otf") format("opentype");font-weight:700}
@font-face{font-family:"JetBrains Mono";src:url("assets/fonts/JetBrainsMono-400.woff2") format("woff2");font-weight:400}
@font-face{font-family:"JetBrains Mono";src:url("assets/fonts/JetBrainsMono-700.woff2") format("woff2");font-weight:700}
:root{--ink:#171614;--slate:#686255;--steel:#808495;--line:#dcd8d4;--chrome:#f0f2f6;--red:#ff4b4b;--crimson:#c53948;--redbg:#ffecec;--green:#079464;--greenbg:#e6f6ef;--blue:#1c83e1;--bluebg:#e6f1fc;--yellow:#fdf4d1;--gold:#e0a800}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:${h}px;overflow:hidden;background:#fff}
#root{position:relative;width:1920px;height:${h}px;font-family:"Pretendard",sans-serif;color:var(--ink)}
#stage{position:absolute;inset:0;background:#fff}
#stage>*{position:absolute}
.mono{font-family:"JetBrains Mono","Pretendard",monospace;font-variant-ligatures:none;white-space:pre}
.h{opacity:0}
.pan{border:4px solid var(--c);border-radius:26px;background:#fff;overflow:hidden}
.pan>h3{position:absolute;left:0;top:0;width:100%;height:72px;background:var(--bg);color:var(--c);font-size:40px;font-weight:700;line-height:70px;padding-left:30px;white-space:nowrap}
.win{border:3px solid var(--line);border-radius:26px;background:#fff;overflow:hidden}
.win>*{position:absolute}
.bar{left:0;top:0;width:100%;height:66px;background:var(--chrome)}
.bar i{position:absolute;top:25px;width:16px;height:16px;border-radius:50%}
.tab{position:absolute;left:128px;top:12px;height:54px;padding:0 26px;background:#fff;border-top:5px solid #3776ab;font-size:30px;line-height:48px}
.addr{position:absolute;left:128px;top:12px;height:42px;padding:0 24px;border-radius:21px;background:#fff;color:var(--slate);font-size:28px;line-height:42px}
.msg{position:absolute;display:flex;align-items:center;border:4px solid #9cc8f2;border-radius:20px;background:#fff;font-weight:600;white-space:nowrap}
.msg img{border-radius:24%;display:block}
.msg.new{background:var(--blue);border-color:var(--blue);color:#fff}
.msg.ans{background:var(--green);border-color:var(--green);color:#fff}
.bdl{border:5px solid var(--blue);border-radius:28px;background:#d6e8fb}
.num{display:inline-grid;font-style:normal}.num>i{grid-area:1/1;font-style:normal;opacity:0}.num>i.on{opacity:1}
`;

// 장면 js에서 바로 쓰는 도우미. t = 시작 초
const JS = `
window.__timelines=window.__timelines||{};
const tl=gsap.timeline({paused:true});
const RED="#ff4b4b",BLUE="#1c83e1",GREEN="#079464",STEEL="#808495",LINE="#dcd8d4";
const to=(s,v,t,d=0.25,e="power2.out")=>tl.to(s,{...v,duration:d,ease:e},t);
const show=(s,t,d=0.2)=>to(s,{opacity:1},t,d);
const hide=(s,t,d=0.2)=>to(s,{opacity:0},t,d,"power2.in");
const pop=(s,t,k=1.2,d=0.35)=>tl.fromTo(s,{scale:k},{scale:1,duration:d,ease:"power3.out",immediateRender:false},t);
const born=(s,t)=>tl.fromTo(s,{opacity:0,scale:0.86},{opacity:1,scale:1,duration:0.26,ease:"back.out(1.6)",immediateRender:false},t);
const from=(s,dx,dy,t,d=0.5,e="power2.inOut")=>{tl.set(s,{opacity:1},t);tl.fromTo(s,{x:dx,y:dy},{x:0,y:0,duration:d,ease:e,immediateRender:false},t)};
const num=(id,v,t)=>{tl.set("#"+id+">i",{opacity:0},t);tl.set("#"+id+'>i[data-v="'+v+'"]',{opacity:1},t);pop("#"+id,t,1.3)};
const past=(s,t)=>to(s,{backgroundColor:"#ffffff",borderColor:"#9cc8f2",color:"#171614"},t,0.3);
`;

// ── 장면 html 도우미. 자리는 모두 px(왼쪽 위 기준) ──
export const at = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
const lights = `<i style="left:28px;background:#ff5f57"></i><i style="left:54px;background:#febc2e"></i><i style="left:80px;background:#28c840"></i>`;
/** 머리글이 있는 상자. tone = blue(우리 앱) | green(제미나이) */
export const pan = (id, x, y, w, h, title, tone, body = "") => `<div class="pan" id="${id}" style="${at(x, y, w, h)};--c:var(--${tone});--bg:var(--${tone}bg)"><h3>${title}</h3>${body}</div>`;
/** 창. tab = 편집기 파일 이름, addr = 브라우저 주소 */
export const win = (id, x, y, w, h, { tab, addr, body = "" } = {}) => `<div class="win" id="${id}" style="${at(x, y, w, h)}"><div class="bar">${lights}<div class="${tab ? "tab" : "addr"} mono">${tab || addr || "localhost:8501"}</div></div>${body}</div>`;
/** 말풍선. who = u(사용자) | a(제미나이), cls = ""(지난 대화) | new(새 글) | ans(새 답), 숨겨 두려면 h를 더한다 */
export const msg = (id, who, text, x, y, w, h, fs, cls = "") => {
  const s = Math.round(h * 0.58);
  return `<div class="msg ${cls}" id="${id}" style="${at(x, y, w, h)};font-size:${fs}px;padding-left:${Math.round(h * 0.18)}px"><img src="assets/${who === "u" ? "user" : "bot"}.png" style="width:${s}px;height:${s}px;margin-right:${Math.round(s * 0.3)}px"/>${text}</div>`;
};
/** 실제 글이 줄마다 담긴 묶음. (x, y)는 첫 줄의 자리. rows = [[who, 글, cls], …], 줄 id는 `${id}r0` … */
export const bundle = (id, x, y, w, rh, gap, fs, rows, cls = "h") => {
  const pad = 14, o = pad + 5;
  return `<div class="bdl ${cls}" id="${id}" style="${at(x - o, y - o, w + 2 * o, rows.length * rh + (rows.length - 1) * gap + 2 * o)}">${rows.map(([who, t, c], i) => msg(`${id}r${i}`, who, t, pad, pad + i * (rh + gap), w, rh, fs, c)).join("")}</div>`;
};
export const arrow = (x, y, w, c = "#cfcac4", dir = 1) => `<svg style="left:${x}px;top:${y}px" width="${w}" height="60" viewBox="0 0 ${w} 60"><path d="${dir > 0 ? `M8 30 H${w - 10} M${w - 34} 8 L${w - 10} 30 L${w - 34} 52` : `M${w - 8} 30 H10 M34 8 L10 30 L34 52`}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** 값이 바뀌는 글자. 장면 js에서 num("id", 값, t) */
export const num = (id, vals, on = vals[0]) => `<span class="num" id="${id}">${vals.map((v) => `<i data-v="${v}"${v === on ? ' class="on"' : ""}>${v}</i>`).join("")}</span>`;

/**
 * 시안 폴더를 만든다. dir = 시안 폴더, title = 슬라이드 제목, page = "8쪽"처럼 부르는 말
 * drafts = { a: { name, desc, html, css, js, at }, … } (at = 한눈에 비교 쪽에 쓸 장면의 초, 없으면 70% 지점), assets = dir/shared 안에서 더 쓸 그림 이름
 */
export function build(dir, { title, page = "", height = 852, css: common = "", assets = [], drafts }) {
  const f = path.join(dir, "durations.json"), dur = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  const info = Object.fromEntries(Object.entries(drafts).map(([k, v]) => [k, { name: v.name, desc: v.desc || "", at: v.at }]));
  fs.writeFileSync(path.join(dir, "drafts.json"), JSON.stringify({ title, page, height, drafts: info }, null, 1));
  for (const [k, v] of Object.entries(drafts)) {
    const d = path.join(dir, k), len = dur[k] || 20, id = `${path.basename(dir)}-${k}`; // 길이는 measure.mjs가 잰다
    fs.mkdirSync(path.join(d, "assets"), { recursive: true });
    fs.cpSync(path.join(ASSETS, "fonts"), path.join(d, "assets/fonts"), { recursive: true });
    for (const p of ["user.png", "bot.png"]) fs.copyFileSync(path.join(ASSETS, p), path.join(d, "assets", p));
    for (const p of assets) fs.copyFileSync(path.join(dir, "shared", p), path.join(d, "assets", p));
    fs.copyFileSync(path.join(ASSETS, "hyperframes.json"), path.join(d, "hyperframes.json"));
    fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: id, private: true, type: "module" }));
    fs.writeFileSync(path.join(d, "meta.json"), JSON.stringify({ id, name: id }));
    fs.writeFileSync(path.join(d, "index.html"), `<!doctype html>
<html lang="ko"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=${height}"/>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>${css(height)}${common}${v.css || ""}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${len}" data-fps="30" data-width="1920" data-height="${height}">
<div id="stage" class="clip" data-start="0" data-duration="${len}" data-track-index="0">
${v.html}
</div></div>
<script>${JS}${v.js}
window.__timelines["main"]=tl;tl.seek(0);</script></body></html>
`);
  }
  console.log(`시안 ${Object.keys(drafts).length}개: ${Object.keys(drafts).join(" ")}`);
}
