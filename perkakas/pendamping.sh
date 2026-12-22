#!/bin/bash
# Dimuat dari perakit media dan pratinjau agar kedua paket membawa program yang sama.
pendamping=(maild vault fetch doc media stream clean oauthcb)
pustaka=(libssl-dev libpoppler-glib-dev libarchive-dev libcairo2-dev libfreetype-dev libfontconfig-dev
         libavcodec-dev libavformat-dev libavutil-dev libswscale-dev libswresample-dev libva-dev)

rakit_pendamping() {
  local akar=$1
  make -s -C "$akar/server" SESSIOND=0 -j3 "${pendamping[@]/#/build/lord-}"
}

salin_pendamping() {
  local tujuan=$1 nama
  for nama in "${pendamping[@]}"; do
    strip -o "$tujuan/lord-$nama" "server/build/lord-$nama"
  done
}
