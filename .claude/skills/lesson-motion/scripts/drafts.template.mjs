// <몇 쪽(슬라이드 번호)> 모션 도해 <M번호 이름> 시안. node drafts.mjs → 시안마다 폴더 하나.
// 색 약속: 진한 파랑 = 새 글, 빈 말풍선 = 지난 대화, 진한 초록 = 새 답. 파란 상자 = 우리 앱, 초록 상자 = 제미나이.
import { build, pan, msg, arrow } from "__BASE__";

// ── A 본보기: 글 하나가 갔다가 답이 돌아오기 ──
const A = () => ({
  name: "본보기", desc: "글 하나가 갔다가 답이 돌아옴",
  html: `${pan("app", 2, 2, 840, 848, "우리 앱", "blue")}${pan("gem", 1078, 2, 840, 848, "제미나이", "green")}
${arrow(876, 268, 168)}${arrow(876, 560, 168, "#cfcac4", -1)}
${msg("q", "u", "안녕", 32, 240, 780, 122, 50, "new h")}${msg("r", "a", "반가워요", 32, 530, 780, 122, 50, "ans h")}`,
  js: `
born("#q",0.6);to("#q",{x:1076},1.5,0.9,"power2.inOut");
tl.set("#r",{x:1076},0);born("#r",2.9);to("#r",{x:0},3.7,0.9,"power2.inOut");`,
});

build(import.meta.dirname, { title: "슬라이드 제목", page: "0쪽", height: 852, drafts: { a: A() } });
