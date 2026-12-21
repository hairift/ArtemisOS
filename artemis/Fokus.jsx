import { View, Text } from '@lordos/sdk'
import { useEffect, useState } from 'react'
import { hitung, ubah, awal } from './waktu.mjs'

export function Fokus({ layar, terlihat }) {
  const [sesi, atur] = useState(awal)
  const [kini, perbarui] = useState(Date.now)
  useEffect(() => {
    if (!sesi.batas) return
    const detak = setInterval(() => {
      const saat = Date.now()
      perbarui(saat)
      if (saat >= sesi.batas) atur(lama => ubah(lama, 'periksa', saat))
    }, 500)
    return () => clearInterval(detak)
  }, [sesi.batas])
  if (!terlihat || layar.w < 560 || layar.h < 420) return null
  const sisa = hitung(sesi, kini)
  const dua = angka => String(angka).padStart(2, '0')
  const judul = sesi.batas ? 'Jeda' : !sisa ? 'Ulangi' : sisa < 1500 ? 'Lanjut' : 'Mulai'
  function aksi(perintah) {
    const saat = Date.now()
    perbarui(saat)
    atur(lama => ubah(lama, perintah, saat))
  }
  const tombol = (nama, perintah, utama) => (
    <View accessibilityLabel={nama} onClick={() => aksi(perintah)}
      style={{ paddingHorizontal: 9, height: 30, justifyContent:'center', alignItems:'center', borderRadius: 8,
        backgroundColor: utama ? '#ffd699' : '#28474a', minWidth: 72, cursor: 'pointer' }}>
      <Text style={{fontWeight:600,fontSize:13,color:utama?'#132d31':'#fff6e5'}}>{nama}</Text>
    </View>
  )
  return <View style={{position:'absolute',left:layar.x+36,top:layar.y+78,width:212,padding:22,
      backgroundColor:'rgba(9,36,40,0.91)',borderRadius:19,border:'1px solid rgba(255,247,215,0.24)'}}>
    <Text style={{fontSize:14,fontWeight:600,color:'#ffcf89'}}>{sisa ? 'Waktu fokus' : 'Saatnya beristirahat'}</Text>
    <Text style={{fontFamily:'brand',fontSize:52,fontWeight:500,color:'#fff6e5'}}>{dua(Math.floor(sisa/60))}:{dua(sisa%60)}</Text>
    <View style={{height:3,marginTop:8,marginBottom:19,backgroundColor:'#486163'}}>
      <View style={{height:3,width:166*sisa/1500,backgroundColor:'#ffcf89'}}/>
    </View>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>{tombol(judul,'alih',true)}{tombol('Atur ulang','ulang',false)}</View>
  </View>
}
