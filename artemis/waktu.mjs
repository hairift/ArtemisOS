export const awal = { sisa: 1500, batas: 0 }

// Tenggat absolut menjaga waktu tetap tepat setelah komputer bangun dari tidur.
export function hitung(sesi, kini) {
  return sesi.batas ? Math.max(0, Math.min(sesi.sisa, Math.ceil((sesi.batas-kini)/1000))) : sesi.sisa
}

export function ubah(sesi, perintah, kini) {
  if (perintah === 'ulang') return awal
  const sisa = hitung(sesi, kini)
  if (perintah === 'periksa') return sisa ? sesi : { sisa: 0, batas: 0 }
  if (sesi.batas) return { sisa, batas: 0 }
  const durasi = sisa || awal.sisa
  return { sisa: durasi, batas: kini + durasi * 1000 }
}
