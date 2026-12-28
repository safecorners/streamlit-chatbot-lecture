#!/bin/zsh
# 시안 폴더를 만들고 drafts.mjs 본보기를 넣는다. 쓰는 법: new_drafts.sh <시안 폴더>  (예: motion/function-calling-drafts)
set -eu
here="${0:A:h}"; dir="${1:?시안 폴더를 적어 주세요}"
[[ -e "$dir/drafts.mjs" ]] && { echo "이미 있음: $dir/drafts.mjs"; exit 1; }
mkdir -p "$dir/shared"; dir="${dir:A}"
rel=$(node -p 'require("path").relative(process.argv[1], process.argv[2])' "$dir" "$here/base.mjs")
sed "s#__BASE__#${rel}#" "$here/drafts.template.mjs" > "$dir/drafts.mjs"
echo "만듦: $dir/drafts.mjs"
