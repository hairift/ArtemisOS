// Hitung berkas dalam indeks Git. Hasil kompilasi lokal tidak ikut dihitung.
import { execFileSync } from 'node:child_process'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const akar = fileURLToPath(new URL('../', import.meta.url))
const berkas = execFileSync('git', ['ls-files','-z','--','mesin/'], {
  cwd: akar, encoding: 'utf8', maxBuffer: 16*1024*1024
}).split('\0').filter(Boolean)
if (!berkas.includes('mesin/server/src/main.c')) {
  throw Error('Kode kompositor belum masuk indeks Git.')
}
const kelompok = {
  C: ['.c'], 'Header C/C++': ['.h'], 'C++': ['.cpp'], JavaScript: ['.js','.mjs','.jsx'],
  Shell: ['.sh'], Python: ['.py'], Rust: ['.rs'], Go: ['.go']
}
for (const [bahasa, akhiran] of Object.entries(kelompok)) {
  const jumlah = berkas.filter(nama=>akhiran.includes(extname(nama))).length
  console.log(bahasa.padEnd(16), jumlah.toLocaleString('id-ID'))
}
console.log('Semua berkas di mesin/',berkas.length.toLocaleString('id-ID'))
