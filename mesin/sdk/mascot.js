// Nama pose mengikuti kontrak SDK agar aplikasi dan tema lama tetap berfungsi.
import { createElement as elemen } from 'react'
import { Image as Gambar } from '@lordos/runtime'
import { t as terjemahkan } from './i18n.js'

const gerak = new Map([
  ['wave', 'sapa'], ['avatar', 'sapa'], ['shield', 'jaga'],
  ['celebrate', 'rayakan'], ['confused', 'cari'], ['run', 'cari'], ['sleep', 'sapa']
])

export function sumberNara(pose) {
  return 'asset:mascot/nara-' + (gerak.get(pose) || 'cari') + '.png'
}

export function Nara({pose = 'confused', size: ukuran = 96, alt: keterangan, style: gaya}) {
  const nama = gerak.has(pose) ? pose : 'confused'
  return elemen(Gambar, {
    src: sumberNara(nama),
    alt: keterangan || terjemahkan('mascot.' + nama),
    style: [{width: ukuran, height: ukuran, objectFit: 'contain'}, gaya]
  })
}

// Alias publik menjaga kompatibilitas tema yang masih mengimpor nama lama.
export { Nara as Alma, sumberNara as almaSource }
