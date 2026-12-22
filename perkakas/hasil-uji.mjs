import { test as uji } from 'node:test'
import { strict as periksa } from 'node:assert'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
const baca=nama=>readFileSync('mesin/'+nama,'utf8')
const data=nama=>JSON.parse(baca(nama))

uji('Setiap artikel hulu memiliki panduan Indonesia yang dapat dicari',()=>{
  for(const nama of readdirSync('mesin/assets/help/en').filter(nama=>nama.endsWith('.md'))){
    const naskah=baca('assets/help/id/'+nama)
    periksa.match(naskah,/^---\ntitle: .+\n/,nama)
    periksa.match(naskah,/\nkeywords: .+\n---\n# /,nama)
    periksa.match(naskah,/\nsection: [a-z]+\n/,nama)
  }
})

uji('Identitas menu, aplikasi dan panduan sesuai edisi',()=>{
  const aplikasi=data('assets/locales/id/apps.json')
  periksa.equal(aplikasi.about,'Tentang ArtemisOS')
  periksa.equal(data('assets/locales/id/shell.json')['menu.about'],aplikasi.about)
  periksa.ok(data('assets/locales/id/help.json')['tour.open'].includes('ArtemisOS'))
  periksa.equal(data('themes/artemis/theme.json').wallpaper.id,'rinjani')
})

uji('Setiap aplikasi bawaan memiliki ikon pada tema hasil rakitan',()=>{
  const ikon=data('themes/artemis/daftar.json')
  for(const folder of readdirSync('mesin/apps')){
    if(!existsSync('mesin/apps/'+folder+'/manifest.json')) continue
    const kode=data('apps/'+folder+'/manifest.json').id
    periksa.ok(ikon.includes(kode),kode)
    periksa.ok(existsSync('mesin/themes/artemis/assets/'+kode+'.png'),kode)
  }
})

uji('Sumber C dan perangkat perakitan tersedia tanpa mengambil repositori tambahan',()=>{
  for (const jalur of ['server/src/main.c','server/Makefile','sdk/index.js','tools/build-theme.mjs','desktop/imager/core/src/lib.rs']) {
    periksa.ok(baca(jalur).length>100,jalur)
  }
})
uji('Empat ilustrasi Nara tersedia sebagai PNG transparan',()=>{
  const tampilan=baca('sdk/mascot.js')
  for (const nama of ['sapa','cari','jaga','rayakan']) {
    const gambar=readFileSync('mesin/assets/mascot/nara-'+nama+'.png')
    periksa.equal(gambar.toString('ascii',1,4),'PNG')
    periksa.equal(gambar[25],6,nama)
    periksa.ok(tampilan.includes("'"+nama+"'"))
  }
})

uji('Nama aplikasi dan bantuan Indonesia menggunakan identitas ArtemisOS',()=>{
  for(const nama of readdirSync('mesin/assets/locales/id').filter(n=>n.endsWith('.json'))){
    for(const teks of Object.values(data('assets/locales/id/'+nama))){
      periksa.doesNotMatch(String(teks),/\bLord[- ]?OS\b/,nama)
    }
  }
  periksa.doesNotMatch(baca('themes/artemis/bantuan.json'),/\bLord[- ]?OS\b/)
})

uji('Semua jenis folder memiliki PNG dan pemetaan Indonesia yang sesuai',async()=>{
  const {folderKindMap,FOLDER_KINDS}=await import('../mesin/sdk/folderkinds.js')
  const nama={Dokumen:'documents',Unduhan:'downloads',Gambar:'pictures',Musik:'music',Video:'videos',Templat:'templates',Publik:'public'}
  const peta=folderKindMap('/rumah','',new Set(Object.keys(nama)))
  for(const [folder,jenis] of Object.entries(nama))periksa.equal(peta.get('/rumah/'+folder),jenis)
  for(const jenis of [...FOLDER_KINDS,'biasa']){
    const gambar=readFileSync('mesin/assets/map/'+jenis+'.png')
    periksa.equal(gambar.readUInt32BE(16),256)
    periksa.equal(gambar.readUInt32BE(20),256)
  }
})

uji('Konfigurasi Fastfetch memuat Nara dan ASCII berukuran 35 kolom dan 16 baris',()=>{
  const {logo,modules:bagian}=data('assets/fastfetch/config.jsonc')
  periksa.equal(logo.type,'data')
  const baris=logo.source.replace(/\$\d/g,'').split('\n')
  periksa.equal(baris.length,16)
  periksa.equal(Math.max(...baris.map(teks=>teks.length)),35)
  for(const teks of baris)periksa.match(teks,/^[ -~]{1,35}$/)
  periksa.match(bagian[0].format,/ArtemisOS.*Nara/)
  for(const jenis of ['cpu','memory','disk'])periksa.ok(bagian.some(b=>b.type===jenis))
})

uji('Seluruh latar edisi Rinjani memiliki gambar utama dan miniatur',()=>{
  for(const nama of ['rinjani','arus','orbit','rona']){
    for(const akhiran of ['.jpg','-mini.jpg']){
      const gambar=readFileSync('mesin/themes/artemis/assets/'+nama+akhiran)
      periksa.equal(gambar.readUInt16BE(0),0xffd8)
    }
  }
})
