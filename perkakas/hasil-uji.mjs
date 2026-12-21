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
  periksa.equal(data('themes/artemis/theme.json').wallpaper.id,'senja')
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
