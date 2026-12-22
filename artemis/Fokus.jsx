import { View, Text, notify, wm } from '@lordos/sdk'
import { useEffect, useState } from 'react'
import { hitung, ubah, awal } from './waktu.mjs'

const bulan='Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(' ')
const hari='Minggu Senin Selasa Rabu Kamis Jumat Sabtu'.split(' ')
const dua=angka=>String(angka).padStart(2,'0')
const kartu={position:'absolute',width:236,borderRadius:20,padding:18}
export function Agenda({layar,terlihat}) {
  const [tanggal,atur]=useState(()=>new Date())
  useEffect(()=>{
    if(!terlihat)return
    const detak=setInterval(()=>atur(new Date()),30000)
    return ()=>clearInterval(detak)
  },[terlihat])
  if(!terlihat || layar.w<560 || layar.h<570)return null
  const indeks=(tanggal.getDay()+6)%7
  return <View accessibilityLabel="Buka kalender" onClick={()=>wm.open('calendar')}
    style={{...kartu,left:layar.x+32,top:layar.y+286,backgroundColor:'#fff6e7',cursor:'pointer'}}>
    <Text style={{fontWeight:700,fontSize:15,color:'#193349'}}>{hari[tanggal.getDay()]}, {tanggal.getDate()} {bulan[tanggal.getMonth()]}</Text>
    <View style={{marginTop:14,flexDirection:'row',justifyContent:'space-between'}}>
      {['S','S','R','K','J','S','M'].map((huruf,i)=>{
        const aktif=i===indeks
        const angka=new Date(tanggal.getFullYear(),tanggal.getMonth(),tanggal.getDate()+i-indeks).getDate()
        return <View key={i} style={{alignItems:'center',width:27,height:46,borderRadius:12,justifyContent:'center',backgroundColor:aktif?'#bb4529':'transparent'}}>
          <Text style={{fontSize:11,color:aktif?'#fff':'#667480'}}>{huruf}</Text>
          <Text style={{fontWeight:600,fontSize:14,color:aktif?'#fff':i>4?'#af452d':'#173347'}}>{angka}</Text>
        </View>
      })}
    </View>
  </View>
}

export function Fokus({layar,terlihat}) {
  const [sesi,atur]=useState(awal)
  const [kini,perbarui]=useState(Date.now)
  const [rehat,istirahat]=useState(false)
  const [selesai,tambah]=useState(0)
  useEffect(()=>{
    if(!sesi.batas)return
    const detak=setInterval(()=>{
      const saat=Date.now()
      perbarui(saat)
      if(saat<sesi.batas)return
      clearInterval(detak)
      atur(lama=>ubah(lama,'periksa',saat))
      if(!rehat)tambah(n=>n+1)
      notify({app:'clock',title:rehat?'Istirahat selesai':'25 menit fokus selesai',
        body:rehat?'Mulai sesi baru saat kamu siap.':'Regangkan tubuh dan alihkan pandangan dari layar selama 5 menit.'})
    },500)
    return ()=>clearInterval(detak)
  },[sesi.batas,rehat])
  if(!terlihat || layar.w<560 || layar.h<420)return null
  const sisa=hitung(sesi,kini),durasi=rehat?300:1500
  function aksi(ulang){
    const saat=Date.now()
    perbarui(saat)
    if(ulang){atur(awal);istirahat(false);return}
    if(!sisa)istirahat(!rehat)
    atur(ubah(sisa?sesi:{sisa:rehat?1500:300,batas:0},'alih',saat))
  }
  const judul=sesi.batas?'Jeda':!sisa?rehat?'Fokus 25 mnt':'Rehat 5 mnt':sisa<durasi?'Lanjut':'Mulai'
  const tombol=(nama,ulang)=><View accessibilityLabel={nama} onClick={()=>aksi(ulang)}
    style={{width:96,height:32,justifyContent:'center',alignItems:'center',borderRadius:11,backgroundColor:ulang?'#30475b':'#ffbc7e',cursor:'pointer'}}>
    <Text style={{fontWeight:600,fontSize:13,color:ulang?'#fff':'#142839'}}>{nama}</Text>
  </View>
  return <View style={{...kartu,left:layar.x+32,top:layar.y+74,height:198,backgroundColor:'rgba(11,32,49,0.92)'}}>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
      <Text style={{fontSize:14,fontWeight:600,color:'#ffbc7e'}}>{!sisa?rehat?'Siap kembali':'Saatnya rehat':rehat?'Istirahat':'Waktu fokus'}</Text>
      <Text style={{fontSize:12,color:'#bfd4e3'}}>{selesai} sesi</Text>
    </View>
    <Text style={{fontFamily:'brand',fontSize:49,fontWeight:500,color:'#fff6e5'}}>{dua(Math.floor(sisa/60))}:{dua(sisa%60)}</Text>
    <View style={{height:4,backgroundColor:'#456075',marginBottom:8}}>
      <View style={{height:4,width:200*sisa/durasi,backgroundColor:'#ffbc7e'}}/>
    </View>
    <Text style={{fontSize:12,color:'#deeaf4',marginBottom:10}}>{rehat?'Sesudah rehat, fokus 25 menit':'25 menit fokus, 5 menit rehat'}</Text>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>{tombol(judul,false)}{tombol('Atur ulang',true)}</View>
  </View>
}
