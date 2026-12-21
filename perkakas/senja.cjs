// Latar Selat Senja. Setiap lapisan memiliki garis punggung dan kabut sendiri.
const gambar = require('sharp')
let benih = 731
function acak(){ benih=(1664525*benih+1013904223)>>>0; return benih/4294967296 }
const lebar=3840, tinggi=2160, piksel=Buffer.alloc(lebar*tinggi*3)
const warna = kode => kode.match(/../g).map(x=>parseInt(x,16))
const campur=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.min(1,Math.max(0,t)))
const langit=['104453','34818a','eeae80','ffcf84','ffab61','226771','092834'].map(warna)
const gunung=['d88459','ba6750','94504a','583f46','24404a','10353d','07252e'].map(warna)
const garis=gunung.map((_,i)=>{
 const deret=Array.from({length:4096},acak)
 return Array.from({length:lebar},(_,x)=>{
 let y=0
 for(let j=2;j<4096;j*=2){
 const z=x*j/lebar,k=Math.floor(z)
 y+=((deret[k]-.5)*(1-z+k)+(deret[k+1]-.5)*(z-k))/j**.82
 }
 const u=x/lebar
 return .505+i*.026+.23*y-Math.abs(u-.635)*(.28+.052*i)*(1+.32*Math.cos(13*u+i*2))
 })
})
const matahari=warna('fff3c7'), cahaya=warna('ffb759'), kabut=warna('fbb271')
for(let y=0;y<tinggi;y++){
 const v=y/tinggi, gelombang=acak(), air=v>.641
 let riak=0
 for(let x=0;x<lebar;x++){
 const u=x/lebar
 riak=riak*.93+(acak()-.5)*.07
 const r=Math.hypot((u-.635)*16/9,v-.408)
 let c=v<.32?campur(langit[0],langit[1],v/.32):campur(langit[1],langit[2],(v-.32)/.225)
 c=campur(c,cahaya,.85*Math.exp(-r*3))
 if(r<.112)c=campur(matahari,langit[3],(v-.32)*4)
 if(air){
 c=campur(langit[5],langit[6],(v-.64)*2.9+riak)
 c=campur(c,langit[4],(.9-(v-.64)*2)*Math.exp(-Math.abs(u-.635+riak*.23)*12))
 if(Math.abs(u-.635+riak*.5)<.008+gelombang*.05 && riak>.039)c=matahari
 }
 for(let i=0;i<7;i++){
 const h=garis[i][x], bas=.60+i*.012
 if(v>h && v<bas)c=campur(gunung[i],kabut,Math.pow((v-h)/(bas-h),2)*(.43-.06*i))
 if(air && v>=bas && 2*bas-v>h+riak*.6)c=campur(c,gunung[i],.75-(v-bas)*2+riak)
 }
 const grain=(acak()-.5)*9
 for(let k=0;k<3;k++)piksel[(y*lebar+x)*3+k]=Math.min(255,Math.max(0,c[k]+grain))
 }
}
const hasil=gambar(piksel,{raw:{width:lebar,height:tinggi,channels:3}})
hasil.clone().jpeg({quality:94}).toFile('artemis/assets/senja.jpg')
hasil.resize(320).jpeg().toFile('artemis/assets/kecil.jpg')
