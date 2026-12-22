#!/bin/bash
# Jalankan dari akar proyek setelah kompilasi Linux.
set -euo pipefail
source perkakas/pendamping.sh
nama=ArtemisOS-0.3.0-beta-linux-amd64
[ "$(uname -m)" = x86_64 ]
mkdir -p hasil
ruang=$(mktemp -d)
trap 'rm -rf -- "$ruang"' EXIT
tujuan="$ruang/$nama"
mkdir -p "$tujuan/mesin/"{server/build,themes,pemberitahuan}
cp -r README.md MEDIA.md PANDUAN.md LISENSI.md LICENSE panduan perkakas artemis "$tujuan/"
(
  cd mesin
  mkdir -p "$tujuan/mesin/tools"
  cp -r tools/themec "$tujuan/mesin/tools/"
  cp -r assets package.json code-manifest.json code-manifest.d THIRD_PARTY.md LICENSE third_party "$tujuan/mesin/"
  cp -r server/{src,protocols,mk,Makefile} "$tujuan/mesin/server/"
  cp -r themes/artemis "$tujuan/mesin/themes/"
  strip -o "$tujuan/mesin/server/build/lord-server-test" server/build/lord-server-test
  salin_pendamping "$tujuan/mesin/server/build"
  for pustaka in react react-reconciler scheduler; do
    cp "node_modules/$pustaka/LICENSE" "$tujuan/mesin/pemberitahuan/$pustaka.txt"
  done
)
tar -C "$ruang" -czf "hasil/$nama.tar.gz" "$nama"
(cd hasil && sha256sum "$nama.tar.gz" > SHA256SUMS-pratinjau)
