"""Uji boot media dengan QEMU tanpa cakram tulis."""
import os
import platform
import sys
import subprocess
import time
from pathlib import Path
from PIL import Image

folder = Path("keluaran")
citra = next(folder.glob("*.iso"))
arm = platform.machine() == "aarch64"
perintah = (["qemu-system-aarch64", "-machine", "virt", "-cpu", "max",
             "-bios", "/usr/share/qemu-efi-aarch64/QEMU_EFI.fd", "-device", "virtio-gpu-pci",
             "-device", "qemu-xhci", "-device", "usb-kbd",
             "-drive", f"file={citra},format=raw,if=none,id=iso,readonly=on",
             "-device", "usb-storage,drive=iso"] if arm else
            ["qemu-system-x86_64", "-vga", "virtio", "-cdrom", str(citra), "-boot", "d"])
cakram = "--cakram" in sys.argv
if cakram:
    jalur_cakram = next(folder.glob("*.vmdk"))
    perintah = ["qemu-system-x86_64", "-vga", "virtio", "-drive", f"file={jalur_cakram},format=vmdk,snapshot=on"]
if os.access("/dev/kvm", os.W_OK):
    if arm:
        perintah[perintah.index("max")] = "host"
    perintah += ["-accel", "kvm"]
perintah += ["-m", "2500", "-smp", "2", "-display", "none", "-monitor", "stdio",
             "-nic", "none", "-no-reboot", "-serial", "file:keluaran/serial.log"]
awalan = "ova-" if cakram else ""
with open(folder / (awalan+"qemu.log"), "w") as catatan:
    proses = subprocess.Popen(perintah, stdin=subprocess.PIPE, stdout=catatan, stderr=catatan, text=True)
    try:
        for urutan in range(1, 33 if arm else 10):
            time.sleep(12)
            if proses.poll() is not None:
                raise RuntimeError("QEMU berhenti")
            jalur = folder / f"{awalan}layar-{urutan}.ppm"
            print("screendump", jalur, file=proses.stdin, flush=True)
            time.sleep(1)
            if not jalur.exists():
                continue
            with Image.open(jalur) as layar:
                layar.save(jalur.with_suffix(".png"))
                contoh = layar.resize((100, 60))
                # Latar Rinjani memiliki langit hijau laut dan matahari kuning.
                hijau = sum(b > r + 15 and g > r + 15 for r, g, b in contoh.getdata())
                terang = sum(r > 225 and g > 175 and b < 220 for r, g, b in contoh.getdata())
                print(urutan, layar.size, hijau, terang, flush=True)
                if hijau > 1500 and terang > 35:
                    layar.save(folder / (awalan+"desktop.png"))
                    # Jalankan perintah melalui pencarian desktop dan papan ketik virtual.
                    if not arm and not cakram:
                        def tombol(kode, tunggu=0.19):
                            print("sendkey", kode, 70, file=proses.stdin, flush=True)
                            time.sleep(tunggu)
                        time.sleep(2)
                        tombol("meta_l-spc", 1)
                        for huruf in "terminal":
                            tombol(huruf)
                        time.sleep(1)
                        tombol("ret", 3)
                        for huruf in "fastfetch":
                            tombol(huruf)
                        tombol("ret", 4)
                        laporan = folder / "terminal.ppm"
                        print("screendump", laporan, file=proses.stdin, flush=True)
                        time.sleep(2)
                        if laporan.exists():
                            with Image.open(laporan) as terminal:
                                terminal.save(folder / "terminal.png")
                    break
        else:
            raise RuntimeError("Desktop belum terdeteksi")
    finally:
        proses.terminate()
        proses.wait(timeout=15)
