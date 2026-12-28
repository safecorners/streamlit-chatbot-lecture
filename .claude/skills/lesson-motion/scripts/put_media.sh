#!/bin/zsh
# 고른 시안을 덱의 영상 폴더에 넣고 첫 장면을 PNG로 뽑는다.
# 쓰는 법: put_media.sh <시안 폴더> <시안> <lesson1|lesson2|lesson3> <이름> [-f]   (-f = 있는 영상을 바꿈)
set -eu
here="${0:A:h}"; from="$1/out/$2.mp4"; rel="docs/slides/deck/assets/media/$3"; dest="${MEDIA_ROOT:-$here/../../../..}/$rel"; name="$4"
[[ -f "$from" ]] || { echo "영상이 없음: $from"; exit 1; }
[[ -e "$dest/$name.mp4" && "${5:-}" != "-f" ]] && { echo "이미 있음: $rel/$name.mp4 (바꾸려면 -f)"; exit 1; }
[[ -z "$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$from")" ]] || { echo "소리 트랙이 있음: $from"; exit 1; }
mkdir -p "$dest"; cp "$from" "$dest/$name.mp4"
ffmpeg -v error -y -i "$dest/$name.mp4" -frames:v 1 "$dest/$name.png"
size=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0:s=x "$dest/$name.mp4")
printf '%s/%s.mp4  %s  sec: %.1f\n' "$rel" "$name" "$size" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$dest/$name.mp4")"
