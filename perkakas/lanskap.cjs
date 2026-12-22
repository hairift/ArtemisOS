// Cetak lanskap berlapis. Benih tetap menjaga letak bintang dan pepohonan.
const gambar=require('sharp')
let benih=301
const acak=()=> (benih=benih*16807%2147483647)/2147483647
const ulang=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const bidang=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const bulat=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const gradasi=(id,a,b)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
function hutan(y,tinggi,c){
 const bukit=x=>y+Math.sin(x/260+y)*75+Math.sin(x/71)*11
 return bidang('M-5 910'+ulang(162,i=>'L'+i*10+' '+bukit(i*10))+'V910Z',c)+ulang(900,i=>{
  let x=i*1.8,h=(.08+acak()**3)*tinggi*(.44+Math.cos(x/260+y)**2),p=bukit(x)+6-h
  return bidang('M'+x+' '+p+ulang(7,j=>'l'+(-h*(.035+j*.003))+' '+h*.15+'l'+h*.025+' '+(-h*.006))+'h'+h*.267+'Z',c)
 })
}
const gunung=bulat(1110,283,101,'#fff3bd')+bidang('M0 452Q300 580 677 353L795 301L850 311Q1170 520 1600 439V910H0Z','#568698')+
 bidang('M641 375L795 301L850 311L988 389L858 346L895 385L813 332L779 376L786 336L711 375L747 342Z','#f5dcc2')+
 bidang('M0 377Q600 690 1600 395V910H0Z','#366e81')+
 '<rect y="398" width="1600" height="230" fill="url(#kabut)"/>'+
 hutan(574,39,'#417986')+hutan(675,85,'#245668')+hutan(800,190,'#10394b')+hutan(882,270,'#082737')+
 ulang(8,i=>'<g transform="translate('+(1050+i*34)+' '+(383-acak()*65-i*8)+') scale('+(acak()+.25)+')">'+bidang('M-18 -6Q-5 -6 0 0Q8 -9 19 -8Q7 -6 0 5Z','#294052')+'</g>')
const antariksa=ulang(1800,()=>bulat(acak()*1600,acak()*840,acak()**5*1.4+.23,acak()<.2?'#ffc79a':'#c1ecff'))+bulat(1028,343,164,'url(#planet)')+
 '<ellipse cx="1028" cy="343" rx="376" ry="42" transform="rotate(-20 1028 343)" stroke="#fce3c5" stroke-width="9" fill="none"/>'+bidang('M874 399A164 164 0 0 1 1182 287Z','url(#planet)')+bulat(800,3530,2890,'#afffff')+bulat(800,3540,2890,'#285881')+bulat(800,3556,2890,'#0a152e')
const ombak=ulang(9,i=>bidang('M-20 '+(200+i*83)+'C475 '+(880+i*20)+' 1090 '+(i*90-680)+' 1620 '+(125+i*110)+'V920H-20Z','url(#lipat'+i+')'))
const gugus=bulat(815,355,237,'#fff1cf')+ulang(8,i=>bidang('M0 '+(396+i*64)+'Q400 '+(i*112+acak()*420)+' 827 '+(490+i*54)+'T1600 '+(280+i*63)+'V901H0Z',['#f5bbc0','#da91a4','#c77188','#ac537c','#934573','#793968','#60285c','#40254c'][i]))
async function cetak(id,a,b,isi){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="2160" viewBox="0 0 1600 900"><defs>'+gradasi('langit',a,b)+gradasi('planet','#ffc582','#692457')+'<linearGradient id="kabut" x2="0" y2="1"><stop stop-color="#ffddb5" stop-opacity="0"/><stop offset="1" stop-color="#ffddb5"/></linearGradient>'+ulang(9,i=>gradasi('lipat'+i,['#fbf5dd','#93ece0','#45d3b2'][i%3],i%2?'#104e7c':'#016264'))+'</defs><rect width="1600" height="900" fill="url(#langit)"/>'+isi+'</svg>'
 const data=await gambar(Buffer.from(svg)).removeAlpha().raw().toBuffer()
 for(let i=0;i<data.length;i+=3){
  const butir=Math.round((acak()-.5)*10)
  for(let j=i;j<i+3;j++)data[j]=Math.max(0,Math.min(255,data[j]+butir))
 }
 const hasil=gambar(data,{raw:{width:3840,height:2160,channels:3}})
 await hasil.jpeg({quality:89}).toFile('artemis/assets/'+id+'.jpg')
 await hasil.resize(480).jpeg().toFile('artemis/assets/'+id+'-mini.jpg')
}
async function buat(){
 await cetak('rinjani','#4189ab','#ffdaab',gunung)
 await cetak('orbit','#040d29','#654574',antariksa)
 await cetak('arus','#079aa7','#062851',ombak)
 await cetak('rona','#f08989','#fff8dc',gugus)
}
buat()
