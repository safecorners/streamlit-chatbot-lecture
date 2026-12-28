#!/bin/zsh
# 시안을 검사하고 영상으로 만든다(세 개씩 함께). 쓰는 법: render.sh <시안 폴더> [a b …]  → <시안 폴더>/out/<시안>.mp4
# 사용 정보는 보내지 않는다(사용자가 허락한 적 없음).
set -u
here="${0:A:h}"; dir="${1:?시안 폴더를 적어 주세요}"; shift; cd "$dir" || exit 1
node drafts.mjs || exit 1
mkdir -p out log
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_SKIP_SKILLS=1
export L="$here/../../hyperframes/scripts/plugin-cli.mjs"
[ $# -eq 0 ] && set -- $(node -p 'Object.keys(JSON.parse(require("fs").readFileSync("drafts.json"))["drafts"]).join("\n")')
one() {
  local k="$1"
  (cd "$k" && node "$L" check --json > "../log/check-$k.json" 2> "../log/check-$k.err"
   node "$L" render --format mp4 --fps 30 --quality delivery -o "../out/$k.mp4" --quiet > "../log/render-$k.log" 2>&1) \
    && echo "$k 완료" || { echo "$k 실패: log/render-$k.log"; return 1; }
}
bad=0
while [ $# -gt 0 ]; do
  pids=()
  for k in "${@:1:3}"; do one "$k" & pids+=($!); done
  for p in $pids; do wait $p || bad=1; done
  shift $(( $# < 3 ? $# : 3 ))
done
exit $bad
