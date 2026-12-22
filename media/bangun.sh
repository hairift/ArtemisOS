#!/bin/bash
# Khusus kontainer perakitan sekali pakai.
set -euo pipefail
test -f /.dockerenv
test ! -e /sistem
export DEBIAN_FRONTEND=noninteractive
arsitektur=$(dpkg --print-architecture)
case "$arsitektur" in
  amd64) grub="grub-pc-bin grub-efi-amd64-bin" ;;
  arm64) grub="grub-efi-arm64-bin" ;;
  *) exit 2 ;;
esac
source /pendamping.sh
apt-get update -qq
apt-get install -y "${pustaka[@]}" --no-install-recommends build-essential pkg-config libxkbcommon-dev libwayland-dev libwayland-bin wayland-protocols libcrypt-dev libxcb1-dev ca-certificates debootstrap squashfs-tools xorriso grub-common $grub mtools dosfstools python3 xz-utils
cd /mesin
make -s -C server SESSIOND=0 -j3 build/lord-server
rakit_pendamping .
versi=0.3.1~beta1
tujuan=/paket/usr/lib/artemisos
mkdir -p "$tujuan"/{themes,bin} /paket/DEBIAN /paket/usr/share/doc/artemisos
strip -o "$tujuan/bin/lord-server" server/build/lord-server
install -Dm644 assets/fastfetch/config.jsonc /paket/etc/xdg/fastfetch/config.jsonc
salin_pendamping "$tujuan/bin"
cp -r assets code-manifest.json code-manifest.d "$tujuan/"
cp -r themes/artemis "$tujuan/themes/"
cp /lisensi /paket/usr/share/doc/artemisos/copyright
cp THIRD_PARTY.md /paket/usr/share/doc/artemisos/
for nama in react react-reconciler scheduler; do
  cp "node_modules/$nama/LICENSE" "/paket/usr/share/doc/artemisos/$nama.txt"
done
cp -r third_party /paket/usr/share/doc/artemisos/
cat >/paket/DEBIAN/control <<EOF
Package: artemisos
Version: $versi
Architecture: $arsitektur
Maintainer: hairift <241956281+hairift@users.noreply.github.com>
Depends: libc6 (>= 2.41), libwayland-server0, libwayland-client0, libxkbcommon0, xkb-data, libcrypt1, fastfetch, libssl3t64, ca-certificates, libpoppler-glib8t64, libarchive13t64, libcairo2, libfreetype6, libfontconfig1, poppler-data, libavcodec61, libavformat61, libavutil59, libswscale8, libswresample5, libva2, libva-drm2
Description: Desktop ArtemisOS dengan tema Rinjani
 Kompositor dan aplikasi untuk sesi langsung ArtemisOS.
EOF
paket="artemisos_${versi}_${arsitektur}.deb"
dpkg-deb --root-owner-group -Zxz -z4 --build /paket "/keluaran/$paket"
debootstrap --variant=minbase --include=ca-certificates trixie /sistem https://deb.debian.org/debian
mount -t proc proc /sistem/proc
mount --bind /dev /sistem/dev
cp "/keluaran/$paket" /sistem/tmp/desktop.deb
chroot /sistem bash -ec "
echo 'deb https://deb.debian.org/debian trixie main' >/etc/apt/sources.list
apt-get update -qq
apt-get install --no-install-recommends -y systemd-sysv dbus-user-session udev /tmp/desktop.deb live-boot live-boot-initramfs-tools busybox zstd linux-image-$arsitektur initramfs-tools fonts-dejavu-core xwayland iproute2 ca-certificates
for biner in /usr/lib/artemisos/bin/*; do ldd \$biner > /tmp/pustaka; if grep -F 'not found' /tmp/pustaka; then exit 1; fi; done
useradd -m -s /bin/bash pengguna
passwd -l root
update-initramfs -u -k all
apt-get clean
rm /tmp/desktop.deb
"
mkdir -p /sistem/home/pengguna/.config/lordos
echo '{"schema":9,"theme":"artemis","language":"id","desktopChosen":true,"welcomeShown":true}' >/sistem/home/pengguna/.config/lordos/settings.json
mkdir -p /sistem/home/pengguna/{Dokumen,Unduhan,Musik,Gambar,Video,Publik,Templat}
cp -r /sistem/etc/xdg/fastfetch /sistem/home/pengguna/.config/
chroot /sistem runuser -u pengguna -- fastfetch --pipe true >/tmp/laporan-sistem
grep -F 'ArtemisOS  0.3.1 beta' /tmp/laporan-sistem
chroot /sistem chown -R pengguna:pengguna /home/pengguna
umount /sistem/dev /sistem/proc
chroot /sistem dpkg-query -W -f='${binary:Package}\t${Version}\t${source:Package}\t${source:Version}\n' >"/keluaran/paket-$arsitektur.tsv"
echo artemisos >/sistem/etc/hostname
: >/sistem/etc/machine-id
cat >/sistem/etc/systemd/system/artemis.service <<'EOF'
[Unit]
Description=Desktop langsung ArtemisOS
After=systemd-udev-trigger.service systemd-user-sessions.service
Conflicts=getty@tty1.service
[Service]
WorkingDirectory=/usr/lib/artemisos/bin
Environment=LANG=C.UTF-8 LORD_GPU=0 XDG_RUNTIME_DIR=/run/artemis
RuntimeDirectory=artemis
ExecStartPre=/usr/bin/chown pengguna:pengguna /run/artemis
ExecStartPre=/usr/bin/chmod 700 /run/artemis
ExecStart=/usr/lib/artemisos/bin/lord-server --user pengguna --theme /usr/lib/artemisos/themes/artemis/theme.bundle.js --fonts /usr/lib/artemisos/assets/fonts
StandardInput=tty-force
TTYPath=/dev/tty1
StandardOutput=journal+console
StandardError=journal+console
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
EOF
chroot /sistem systemctl mask getty@tty1.service
chroot /sistem systemctl enable artemis.service
if [ "${SASARAN:-}" = pi5 ]; then
  bash /media/pi.sh
  exit 0
fi
mkdir -p /citra/{live,boot/grub}
cp /sistem/boot/vmlinuz-* /citra/live/linux
cp /sistem/boot/initrd.img-* /citra/live/initrd
mksquashfs /sistem /citra/live/filesystem.squashfs -comp zstd -noappend -no-progress -e boot var/lib/apt/lists
cat >/citra/boot/grub/grub.cfg <<'EOF'
set timeout=3
set default=0
menuentry 'ArtemisOS 0.3.1 Beta | Rinjani' {
  linux /live/linux boot=live components quiet console=tty0
  initrd /live/initrd
}
EOF
grub-mkrescue -o "/keluaran/ArtemisOS-0.3.1-beta-$arsitektur.iso" /citra -- -volid ARTEMIS_LIVE
