// Beberapa uji mesin mengimpor jalur absolut. Node di Windows memerlukan URL berkas.
import { pathToFileURL } from 'node:url'

export function resolve(nama, konteks, lanjut) {
  return lanjut(/^[a-z]:[\\/]/i.test(nama) ? pathToFileURL(nama).href : nama, konteks)
}
