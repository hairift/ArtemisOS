// Jalankan komponen asli dengan waktu buatan agar pengujian tidak menunggu setengah jam.
import { test as uji } from 'node:test'
import { strict as periksa } from 'node:assert'
import { runInNewContext } from 'node:vm'
import { buildSync } from '../mesin/node_modules/esbuild/lib/main.js'

const kode=buildSync({
  entryPoints:['artemis/Fokus.jsx'],bundle:true,format:'cjs',write:false,
  external:['react','@lordos/sdk'],jsxFactory:'simpul'
}).outputFiles[0].text

function siapkan(nama){
  const keadaan=[],pesan=[],buka=[],pemicu=new Set()
  let urutan,waktu=new Date(2026,0,1,11,59).getTime()
  const modul={exports:{}}
  const pustaka={
    react:{
      useState(awal){
        const i=urutan++
        if(!(i in keadaan))keadaan[i]=typeof awal==='function'?awal():awal
        return [keadaan[i],nilai=>{keadaan[i]=typeof nilai==='function'?nilai(keadaan[i]):nilai}]
      },
      useEffect(efek,nilai){
        const i=urutan++,lama=keadaan[i]
        if(lama && nilai.every((x,j)=>x===lama.nilai[j]))return
        lama?.akhiri?.()
        keadaan[i]={nilai,akhiri:efek()}
      }
    },
    '@lordos/sdk':{View:'View',Text:'Text',notify:isi=>pesan.push(isi),wm:{open:id=>buka.push(id)}}
  }
  runInNewContext(kode,{
    module:modul,require:id=>pustaka[id],
    Date:class extends Date {
      static now(){return waktu}
      constructor(...bagian){super(...(bagian.length?bagian:[waktu]))}
    },
    setInterval:aksi=>{pemicu.add(aksi);return aksi},clearInterval:aksi=>pemicu.delete(aksi),
    simpul:(jenis,sifat,...anak)=>({jenis,sifat,anak})
  })
  function tampil(terlihat=true){
    urutan=0
    const akar=modul.exports[nama]({layar:{x:0,y:0,w:1280,h:800},terlihat})
    const tombol={},teks=[]
    function telusuri(bagian){
      if(Array.isArray(bagian))return bagian.forEach(telusuri)
      if(!bagian?.jenis){teks.push(bagian);return}
      if(bagian.sifat?.onClick)tombol[bagian.sifat.accessibilityLabel]=bagian.sifat.onClick
      bagian.anak.forEach(telusuri)
    }
    telusuri(akar)
    return {tombol,teks:teks.join('')}
  }
  function maju(detik){waktu+=detik*1000;for(const aksi of pemicu)aksi()}
  return {tampil,maju,pesan,buka,pemicu}
}

uji('Fokus tersembunyi tetap selesai sekali, dilanjutkan rehat dan sesi kedua',()=>{
  const {tampil,maju,pesan,pemicu}=siapkan('Fokus')
  tampil().tombol.Mulai()
  tampil(false)
  maju(1501)
  periksa.equal(pesan.length,1)
  periksa.equal(pemicu.size,0)
  periksa.match(tampil().teks,/1 sesi/)
  tampil().tombol['Rehat 5 mnt']()
  periksa.match(tampil().teks,/05:00/)
  maju(60)
  tampil().tombol.Jeda()
  tampil()
  maju(400)
  periksa.match(tampil().teks,/04:00/)
  tampil().tombol.Lanjut()
  tampil()
  maju(240)
  periksa.equal(pesan.length,2)
  tampil().tombol['Fokus 25 mnt']()
  periksa.match(tampil().teks,/25:00/)
  maju(1500)
  periksa.match(tampil().teks,/2 sesi/)
  periksa.equal(pesan.length,3)
  tampil().tombol['Atur ulang']()
  periksa.equal(pemicu.size,0)
})

uji('Kalender melintasi tahun, membuka aplikasi dan berhenti saat disembunyikan',()=>{
  const {tampil,maju,buka,pemicu}=siapkan('Agenda')
  periksa.match(tampil().teks,/Kamis, 1 JanuariS29S30R31K1J2S3M4/)
  maju(86400)
  periksa.match(tampil().teks,/Jumat, 2 Januari/)
  tampil().tombol['Buka kalender']()
  periksa.deepEqual(buka,['calendar'])
  tampil(false)
  periksa.equal(pemicu.size,0)
})
