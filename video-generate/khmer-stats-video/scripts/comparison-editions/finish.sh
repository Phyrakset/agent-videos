#!/bin/bash
# finish.sh <slug> : mux once (limited-range BT.709 + single AAC), preview, probe, sync
set -e; N=$1; cd out/$N
ffmpeg -v error -y -i video-only.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -crf 17 -preset medium -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart $N-final.mp4
ffmpeg -v error -y -i $N-final.mp4 -vf scale=540:960 -c:v libx264 -crf 24 -preset medium -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart $N-preview.mp4
for f in $N-final.mp4 $N-preview.mp4; do ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,pix_fmt,color_range,nb_read_frames:format=duration -of compact $f; done
cd ../..; python3 build/sync_generic.py $N
