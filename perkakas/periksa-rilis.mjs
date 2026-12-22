// Bandingkan jumlah periksa aset di GitHub dengan daftar hasil kompilasi.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

const github = (...argumen) => execFileSync('gh',argumen,{encoding:'utf8'})
const proyek = 'hairift/ArtemisOS'
const rilis = JSON.parse(github('release','view','v0.3.0-beta','-R',proyek,'--json','assets,isDraft'))
const aset = new Map(rilis.assets.map(berkas=>[berkas.name,berkas]))
const diperiksa = new Set()
for(const [nama,berkas] of aset){
  if(!nama.startsWith('SHA256SUMS-')) continue
  const isi = github('api','-H','Accept: application/octet-stream',berkas.apiUrl)
  if('sha256:'+createHash('sha256').update(isi).digest('hex')!==berkas.digest) throw Error(nama)
  for(const baris of isi.trim().split('\n')){
    const [nilai,jalur]=baris.split('  ')
    if(!aset.has(jalur) || aset.get(jalur).digest!=='sha256:'+nilai) throw Error('Berkas tidak cocok '+jalur)
    diperiksa.add(jalur)
    console.log('Sesuai',jalur)
  }
  diperiksa.add(nama)
}
if(!aset.size || diperiksa.size!==aset.size) throw Error('Ada berkas yang belum diperiksa')
