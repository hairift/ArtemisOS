import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'

const baca = jalur => readFileSync(jalur, 'utf8')
const simpan = (jalur, data) => writeFileSync(jalur, JSON.stringify(data, null, 2)+'\n')
const artikel = JSON.parse(baca('artemis/bantuan.json'))
const bantuan = 'mesin/assets/help/'
mkdirSync(bantuan+'id', {recursive:true})

// Pertahankan nomor urut, kelompok dan tautan aplikasi yang dipakai mesin pencarian.
for (const nama of readdirSync(bantuan+'en').filter(nama=>nama.endsWith('.md'))) {
  const kode = nama.slice(0,-3)
  if (!artikel[kode]) throw Error('Artikel belum tersedia untuk '+kode)
  const [judul, ...isi] = artikel[kode]
  const kepala = baca(bantuan+'en/'+nama).split('---')[1].split(/\r?\n/).filter(baris=>/^(app|section|order):/.test(baris))
  const kata = [...new Set(isi.join(' ').toLowerCase().match(/[a-z]{5,}/g))].slice(0,12)
  writeFileSync(bantuan+'id/'+nama,['---','title: '+judul,...kepala,'keywords: '+kata.join(', '),'---','# '+judul,'',isi.join('\n\n'),''].join('\n'))
}
const direktori = 'mesin/assets/locales/id/'
for (const nama of ['shell','about','help','apps']) {
  const jalur = direktori+nama+'.json'
  const pesan = JSON.parse(baca(jalur))
  for (const kunci of Object.keys(pesan)) {
    if (/^(menu\.about|help\.|tour\.|desktop\.|app\.about)/.test(kunci)) pesan[kunci]=pesan[kunci].replaceAll('LordOS','ArtemisOS')
  }
  if(nama==='apps') pesan.about='Tentang ArtemisOS'
  if(nama==='about') Object.assign(pesan,{
    build:'Mesin {b}',buildLabel:'Mesin',codeDevelopment:'Versi pengembangan',
    tagline:'Selat Senja · Desktop Linux berbasis Debian dan Wayland',
    credits:'ArtemisOS oleh hairift. Mesin desktop LordOS oleh iPERFEX dan kontributor. Kode utama menggunakan lisensi MIT.',
    codeDevNote:'Versi pengembangan tanpa tanda tangan digital.'
  })
  if(nama==='shell') pesan['code.recovery.fix']='Periksa SHA-256 media ArtemisOS dan mulai kembali dari salinan yang utuh.'
  simpan(jalur,pesan)
}

// Sisipkan identitas edisi hanya selama perakitan, lalu pulihkan sumber dependensi.
export function denganIdentitas(rakit) {
  const jalur='mesin/apps/about/index.jsx'
  const sumber=baca(jalur)
  const pengganti=sumber
    .replace('import { View, Text,','import { Image, View, Text,')
    .replace('<LordOSLogo size={size} />','<Image src="assets/about.png" style={{width:size,height:size}} />')
    .replace('<Alma pose="avatar" size={24} />','<Icon size={24} />')
    .replace('<LordOSWordmark size={typeScale.largeTitle} crown={false} />','<Text style={{fontFamily:"brand",fontSize:typeScale.largeTitle,fontWeight:700,color:t.text}}>ArtemisOS</Text>')
    .replace('const ver = lordosVersion(info);','const ver = { version: "0.2.0", channel: "beta", build: "LordOS " + lordosVersion(info).version };')
  if (!pengganti.includes('>ArtemisOS</Text>')) throw Error('Struktur halaman Tentang berubah')
  // Media uji membuka desktop langsung. Alur akun pertama tetap milik mesin.
  const pembuka='mesin/sdk/livestart.js'
  const asal=baca(pembuka)
  const langsung=asal.replace(/^  return hasApp\('installer'\).*?;/m,"  return null;")
  if (asal===langsung) throw Error('Konfigurasi pembuka sesi berubah')
  try {
    writeFileSync(pembuka,langsung)
    writeFileSync(jalur,pengganti)
    rakit()
  } finally {
    writeFileSync(pembuka,asal)
    writeFileSync(jalur,sumber)
  }
}
