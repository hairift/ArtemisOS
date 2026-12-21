import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'

const baca = jalur => readFileSync(jalur, 'utf8')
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
