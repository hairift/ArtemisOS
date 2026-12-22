"""Ambil gambar dari kompositor uji Linux dalam profil sementara."""
import json
import os
import sys
from pathlib import Path
import socket
import subprocess
import tempfile
import time
from PIL import Image

interaktif = "--jendela" in sys.argv
akar = Path(__file__).resolve().parents[1] / "mesin"
if os.geteuid() == 0:
    raise SystemExit("Jalankan sebagai pengguna biasa.")
if interaktif:
    import tkinter as tk
    jendela = tk.Tk()
    jendela.title("ArtemisOS - Pratinjau beta")
    ukuran = f"{min(1440,jendela.winfo_screenwidth()-64)}x{min(900,jendela.winfo_screenheight()-100)}"
else:
    ukuran = "1600x900"
tujuan = Path(os.environ.get("HASIL", akar.parent / "panduan"))
if not interaktif:
    tujuan.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as ruang:
    direktori = Path(ruang)
    rumah = direktori / "rumah"
    konfigurasi = rumah / ".config/lordos"
    konfigurasi.mkdir(parents=True)
    import shutil
    shutil.copytree(akar / "assets/fastfetch", rumah / ".config/fastfetch")
    (konfigurasi / "settings.json").write_text(json.dumps(dict(schema=9, desktopChosen=True, language="id", theme="artemis", welcomeShown=True, dockMagnify=interaktif)))
    for nama in ("Dokumen", "Gambar", "Musik", "Unduhan", "Video"):
        (rumah / nama).mkdir()
    lingkungan = dict(os.environ, HOME=str(rumah), XDG_RUNTIME_DIR=ruang, LORD_GPU="0", LORD_HEADLESS_DRAW="1")
    for nama in ("DISPLAY", "WAYLAND_DISPLAY", "DBUS_SESSION_BUS_ADDRESS", "XDG_CONFIG_HOME", "XDG_DATA_HOME"):
        lingkungan.pop(nama, None)
    lingkungan["XDG_CONFIG_HOME"] = str(rumah / ".config")
    proses = subprocess.Popen(["./build/lord-server-test", "--headless", ukuran, "--test-hooks", "--theme",
                               str(akar / "themes/artemis/theme.bundle.js")], cwd=akar / "server", env=lingkungan)
    def kirim(perintah):
        with socket.socket(socket.AF_UNIX, socket.SOCK_SEQPACKET) as sambungan:
            sambungan.settimeout(20)
            sambungan.connect(str(direktori / "lordos-test-hooks.sock"))
            sambungan.send(perintah.encode())
            jawaban = sambungan.recv(200)
            if not jawaban.startswith(b"ok"):
                raise RuntimeError(jawaban)
    def ambil(nama):
        time.sleep(1)
        kirim("frame output")
        with Image.open(direktori / "lordos-test-frame-output.ppm") as gambar:
            gambar.save(tujuan / (nama+".png"))
            gambar.thumbnail((800,450))
            if os.environ.get("HASIL"):
                gambar.save(tujuan / "kecil.jpg")
    def klik(x,y):
        for pesan in (f"ptr {x} {y}", "btn 0 1", "btn 0 0", "ptr 1 899"):
            kirim(pesan)
            time.sleep(.12)
    try:
        for _ in range(100):
            if proses.poll() is not None:
                raise RuntimeError("Kompositor berhenti")
            if (direktori / "lordos-test-hooks.sock").exists():
                break
            time.sleep(.1)
        time.sleep(3)
        if interaktif:
            kanvas = tk.Label(jendela, borderwidth=0)
            kanvas.pack()
            def tampil():
                kirim("frame output")
                kanvas.gambar = tk.PhotoImage(file=str(direktori / "lordos-test-frame-output.ppm"))
                kanvas.configure(image=kanvas.gambar)
                jendela.after(80, tampil)
            def tetikus(kejadian):
                kirim(f"ptr {kejadian.x} {kejadian.y}")
                if kejadian.num in (4,5):
                    if kejadian.type == tk.EventType.ButtonPress:
                        kirim("wheel 1" if kejadian.num == 4 else "wheel -1")
                elif kejadian.num in (1,2,3):
                    kirim(f"btn {kejadian.num-1} {int(kejadian.type == tk.EventType.ButtonPress)}")
            for jenis in ("Motion","ButtonPress","ButtonRelease"):
                kanvas.bind(f"<{jenis}>", tetikus)
            for jenis in ("KeyPress","KeyRelease"):
                jendela.bind(f"<{jenis}>",lambda tombol: kirim(f"key {tombol.keycode-8} {int(tombol.type == tk.EventType.KeyPress)}"))
            tampil()
            if "--uji" in sys.argv:
                jendela.after(1500, jendela.destroy)
            jendela.mainloop()
            sys.exit(0)
        ambil("desktop")
        klik(91,226)
        time.sleep(2)
        ambil("fokus")
        klik(426,847)
        ambil("berkas")
    finally:
        proses.terminate()
        proses.wait(timeout=5)
