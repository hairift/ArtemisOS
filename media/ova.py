"""Kemas ISO hibrida menjadi mesin virtual langsung dalam format OVF."""
from pathlib import Path
import hashlib
import subprocess
import tarfile
import uuid
import xml.etree.ElementTree as elemen

keluaran = Path("keluaran")
citra = next(keluaran.glob("*amd64.iso"))
nama = citra.stem
cakram = keluaran / (nama+"-disk1.vmdk")
deskripsi = keluaran / (nama+".ovf")
daftar = keluaran / (nama+".mf")
subprocess.run(["qemu-img", "convert", "-f", "raw", "-O", "vmdk", "-o", "subformat=streamOptimized", citra, cakram], check=True)
subprocess.run(["qemu-img", "compare", "-f", "raw", "-F", "vmdk", citra, cakram], check=True)
acuan = Path("mesin/tools/iso/build-ova.sh").read_text()
isi = acuan[acuan.index("<?xml"):acuan.index("</Envelope>")+11]
for lama, baru in {
    "$NAME": nama, "$VERSION": "0.2.1-beta", "$VMDK_B": str(cakram.stat().st_size),
    "$((DISK_GB * 1073741824))": str(citra.stat().st_size),
    "$UUID_VM": str(uuid.uuid4()), "$UUID_DISK": str(uuid.uuid4()),
    "LordOS": "ArtemisOS", "https://lordos.org": "https://github.com/hairift/ArtemisOS",
    "080027000000": "080027"+uuid.uuid4().hex[:6].upper()
}.items():
    isi = isi.replace(lama, baru)
if "$" in isi:
    raise ValueError("Masih ada parameter OVF tanpa nilai")
elemen.fromstring(isi)
deskripsi.write_text(isi+"\n")
with daftar.open("w") as hasil:
    for jalur in (deskripsi, cakram):
        with jalur.open("rb") as sumber:
            nilai = hashlib.file_digest(sumber, "sha256").hexdigest()
        hasil.write(f"SHA256({jalur.name})= {nilai}\n")
with tarfile.open(keluaran / (nama+".ova"), "w", format=tarfile.USTAR_FORMAT) as arsip:
    for jalur in (deskripsi, daftar, cakram):
        arsip.add(jalur, arcname=jalur.name)
