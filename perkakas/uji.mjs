import { strict as periksa } from 'node:assert'
import { awal, hitung, ubah } from '../artemis/waktu.mjs'
import { readFileSync, existsSync } from 'node:fs'
import { test as uji } from 'node:test'

uji('Jeda dan lanjut mempertahankan sisa waktu',()=>{
  const mulai=ubah(awal,'alih',1000)
  periksa.equal(hitung(mulai,1999),1500)
  const jeda=ubah(mulai,'alih',6000)
  periksa.equal(hitung(jeda,40000),1495)
  const lanjut=ubah(jeda,'alih',41000)
  periksa.equal(hitung(lanjut,44000),1492)
  periksa.deepEqual(ubah(lanjut,'ulang',45000),awal)
})
uji('Setelah tidur panjang, sesi selesai dan bisa diulang',()=>{
  const mulai=ubah(awal,'alih',100)
  const akhir=ubah(mulai,'periksa',3000000)
  periksa.equal(akhir.sisa,0)
  periksa.equal(akhir.batas,0)
  periksa.equal(ubah(akhir,'alih',3000000).sisa,1500)
  periksa.equal(hitung(mulai,-10000),1500)
})
uji('Semua ikon Nara ada, unik, dan berukuran 256 piksel',()=>{
  const daftar=JSON.parse(readFileSync('artemis/daftar.json'))
  periksa.equal(daftar.length,new Set(daftar).size)
  for(const nama of daftar){
    const data=readFileSync('artemis/assets/'+nama+'.png')
    periksa.equal(data.readUInt32BE(16),256)
    periksa.equal(data.readUInt32BE(20),256)
  }
})
uji('Tautan lokal dokumentasi tersedia',()=>{
  for(const nama of ['README.md','PANDUAN.md','LISENSI.md','MEDIA.md']){
    for(const [,tautan] of readFileSync(nama,'utf8').matchAll(/\]\(([^)]+)\)/g)){
      if(tautan.startsWith('https:'))continue
      const [jalur,bagian]=tautan.split('#')
      periksa.ok(existsSync(jalur||nama),tautan)
      if(bagian){
        const judul=readFileSync(jalur||nama,'utf8').split(/\r?\n/).filter(teks=>/^#+ /.test(teks))
        periksa.ok(judul.some(teks=>teks.replace(/^#+ /,'').toLowerCase().replaceAll(' ','-')===bagian),tautan)
      }
    }
  }
})

uji('Seluruh artikel memiliki judul unik dan petunjuk bahasa Indonesia',()=>{
  const kumpulan=JSON.parse(readFileSync('artemis/bantuan.json','utf8'))
  const judul=new Set()
  for(const [kode,[nama,...paragraf]] of Object.entries(kumpulan)){
    periksa.match(kode,/^[a-z0-9-]+$/)
    periksa.ok(nama && !judul.has(nama),kode)
    judul.add(nama)
    periksa.ok(paragraf.length>=2 && paragraf.every(teks=>teks.length>25),kode)
  }
  periksa.equal(judul.size,46)
})
