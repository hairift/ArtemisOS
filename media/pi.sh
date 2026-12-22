#!/bin/bash
# Pembuatan citra Pi 5 memakai berkas biasa tanpa mempartisi disk komputer.
set -euo pipefail
test -f /.dockerenv
test "$(dpkg --print-architecture)" = arm64
apt-get install -y --no-install-recommends fdisk e2fsprogs
install -m644 /mesin/tools/release/raspberrypi-archive-keyring.pgp /sistem/etc/apt/keyrings/pi.pgp
cp /mesin/tools/rpi/rootfs/etc/apt/preferences.d/raspberrypi /sistem/etc/apt/preferences.d/
echo 'deb [signed-by=/etc/apt/keyrings/pi.pgp] https://archive.raspberrypi.com/debian trixie main' >/sistem/etc/apt/sources.list.d/pi.list
mkdir -p /sistem/boot/firmware
mount -t proc proc /sistem/proc
mount --bind /dev /sistem/dev
chroot /sistem apt-get update -qq
chroot /sistem apt-get install -y --no-install-recommends linux-image-rpi-2712 raspi-firmware
chroot /sistem apt-get clean
umount /sistem/dev /sistem/proc
cd /sistem
versi=$(ls boot/vmlinuz-*-rpi-2712 | sort -V | tail -1)
versi=${versi#boot/vmlinuz-}
firmware=boot/firmware
cp "boot/vmlinuz-$versi" "$firmware/kernel_2712.img"
cp "boot/initrd.img-$versi" "$firmware/initramfs_2712"
if ! test -s "$firmware/bcm2712-rpi-5-b.dtb"; then
  cp /sistem/usr/lib/linux-image-"$versi"/broadcom/bcm2712*.dtb "$firmware/"
  cp -r /sistem/usr/lib/linux-image-"$versi"/overlays "$firmware/"
fi
cat >"$firmware/config.txt" <<'EOF'
[all]
arm_64bit=1
kernel=kernel_2712.img
initramfs initramfs_2712 followkernel
disable_fw_kms_setup=1
display_auto_detect=1
dtoverlay=vc4-kms-v3d
disable_overscan=1
EOF
echo 'console=tty1 root=LABEL=ARTEMIS_ROOT rootfstype=ext4 rootwait rw quiet' >"$firmware/cmdline.txt"
printf 'LABEL=ARTEMIS_ROOT / ext4 defaults 0 1\nLABEL=ARTEMISBOOT /boot/firmware vfat defaults 0 2\n' >etc/fstab
for objek in kernel_2712.img initramfs_2712 config.txt cmdline.txt bcm2712-rpi-5-b.dtb overlays/vc4-kms-v3d.dtbo; do
  test -s "$firmware/$objek" || { echo "Tidak ada $objek"; exit 1; }
done
chroot /sistem dpkg-query -W -f='${binary:Package}\t${Version}\t${source:Package}\t${source:Version}\n' >/keluaran/paket-pi5.tsv
truncate -s 512M /boot.fat
mkfs.vfat -F 32 -n ARTEMISBOOT /boot.fat
mcopy -si /boot.fat "$firmware"/* ::
fsck.fat -n /boot.fat
mv "$firmware" /firmware-pi
mkdir "$firmware"
truncate -s 3584M /akar.ext4
mkfs.ext4 -q -F -d /sistem -L ARTEMIS_ROOT /akar.ext4
e2fsck -fn /akar.ext4
citra=/keluaran/ArtemisOS-0.3.0-beta-pi5.img
truncate -s 4100M "$citra"
printf 'label: dos\nstart=8192,size=1048576,type=c,bootable\nstart=1056768,type=83\n' | sfdisk "$citra"
dd if=/boot.fat of="$citra" bs=1M seek=4 conv=notrunc,sparse status=none
dd if=/akar.ext4 of="$citra" bs=1M seek=516 conv=notrunc,sparse status=none
sfdisk --verify "$citra"
xz -T3 -3 "$citra"
