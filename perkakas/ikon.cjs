// Bentuk dasar dipahat pada kisi 100 unit. Kilau atas dan tepi bawah mengikuti bahan.
const fs=require('node:fs'), gambar=require('sharp')
const arsir=(nama,a,b)=>'<linearGradient id="'+nama+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
const putih='#fffdf3', tinta='#142f42', baja='url(#b)', kertas='url(#k)', laut='url(#l)', merah='url(#m)', emas='url(#e)', gelap='url(#g)'
const kotak=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const bulat=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const bidang=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const garis=(d,c,w=5)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const putar=(a,s)=>'<g transform="rotate('+a+' 50 50)">'+s+'</g>'
const ulang=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const lapis=(c,x=8,y=8,w=84,h=84,r=21)=>kotak(x,y+3,w,h,r,'#14203666')+kotak(x,y,w,h,r,c)+garis('M'+(x+r)+' '+(y+1)+'h'+(w-2*r),'#ffffff88',1.5)
const nara=bidang('M26 69Q19 88 53 97L78 73L97 80Q95 63 75 63Z',merah)+bidang('M32 78L55 87L72 77L53 94Z','#ad391e')+
ulang(2,i=>bulat(i?79:21,24,18,tinta)+bulat(i?79:21,24,12,'#f29b74'))+
bidang('M6 58Q9 10 50 10Q91 10 94 58L90 56L94 67Q75 84 50 84Q25 84 6 67L10 56Z',tinta)+
bidang('M50 49C31 15 8 40 16 63Q21 77 50 81Q79 77 84 63C92 40 69 15 50 49Z','#ffe6b9')+
bidang('M39 22A12 12 0 1 0 58 13A11 11 0 0 1 39 22',emas)+
ulang(2,i=>putar(i?18:-18,bulat(i?67:33,49,10,'#331e20')+bulat(i?65:31,45,3.6,putih)))+
bidang('M43 64Q50 61 57 64Q50 76 43 64','#432328')+garis('M45 71Q50 76 55 71','#7e412b',2)
const simbol={
 home:'M32 61L50 45L68 61M38 57V74H62V57',desktop:'M31 47H69V69H31ZM50 70V76M41 76H59',
 documents:'M39 44H55L62 51V76H39ZM46 57H55M46 65H55',downloads:'M50 43V66M38 56L50 68L62 56M35 76H65',
 music:'M44 70V49L64 44V65M44 70a5 4 0 1 0 0 .1M64 65a5 4 0 1 0 0 .1',
 pictures:'M31 46H69V74H31ZM32 70L44 58L52 66L58 60L68 70M57 54h1',
 videos:'M31 48H55V72H31ZM56 58L69 50V70L56 62',templates:'M34 46H66V74H34ZM35 56H65M46 57V74',
 public:'M50 46a6 6 0 1 0 .1 0M36 74Q50 51 64 74ZM30 55v1M70 55v1',
 cloud:'M37 70C24 70 26 53 37 54C40 38 60 40 62 55C75 53 78 70 63 70Z',
 machines:'M32 52L50 43L68 52V70L50 79L32 70ZM32 52L50 61L68 52M50 61V79',
 notes:'M37 45H65V76H37ZM45 45V76M52 55H58', biasa:'', files:'M36 58L48 46L61 58L48 71ZM52 46L65 58L52 71'}
const folder=jenis=>bidang('M4 83V21Q4 13 12 13H37L47 23H88Q96 23 96 32V83Z','#246bb2')+kotak(10,28,80,46,5,'#bfdfef')+kotak(12,32,76,46,5,putih)+lapis(({music:merah,pictures:emas,documents:'url(#u)',downloads:'url(#a)',videos:'url(#p)'})[jenis]||laut,3,36,94,50,8)+garis(simbol[jenis],'#102948aa',4.3)
const pensil=putar(40,kotak(58,1,16,75,5,emas)+kotak(58,2,16,11,4,merah)+kotak(58,13,16,8,1,baja)+bidang('M58 74H74L66 94Z','#efc999')+bidang('M63 87H69L66 94Z',tinta))
const jam=bulat(50,51,46,gelap)+bulat(50,50,40,kertas)+ulang(12,i=>putar(i*30,kotak(48,13,4,i%3?5:9,2,tinta)))+garis('M32 39L50 51L69 31',tinta,6)+garis('M50 57V22','#f44',2)+bulat(50,51,4,'#e54d32')
const layar=isi=>lapis(baja,3,12,94,74,11)+kotak(8,17,84,62,7,gelap)+isi
const lensa=bulat(50,52,30,tinta)+bulat(50,52,25,baja)+bulat(50,52,21,gelap)+bulat(50,52,15,'#196b83')+bulat(50,52,11,'#131932')+bulat(43,43,5,'#afffff')
const kunci=garis('M28 51V33A22 22 0 1 1 72 33V51',baja,11)+lapis(emas,16,40,68,50,10)+bulat(50,60,8,tinta)+kotak(46,59,8,19,3,tinta)
const lembar=lapis(kertas,15,5,70,89,9)+ulang(5,i=>kotak(25,24+12*i,48,3,1,'#899fbb'))
const segitiga=bidang('M41 31L71 50L41 69Z',putih)
const cakram=bulat(50,50,45,baja)+bulat(50,50,40,gelap)+ulang(5,i=>garis('M50 '+(14+i*3)+'a'+(36-i*3)+' '+(36-i*3)+' 0 1 0 .1 0','#ffffff26',1))+bulat(50,50,18,merah)+bulat(50,50,5,putih)
const roda=ulang(12,i=>putar(i*30,kotak(44,6,12,20,3,baja)))+bulat(50,50,36,baja)+bulat(50,50,28,gelap)+ulang(6,i=>putar(i*60,kotak(47,22,6,21,2,baja)))+bulat(50,50,17,baja)+bulat(50,50,10,tinta)
const tong=penuh=>(penuh?putar(-16,kotak(27,8,38,60,2,laut))+putar(20,kotak(35,4,40,60,2,emas)):'')+bidang('M14 22L23 86Q50 99 77 86L86 22Z',baja)+garis('M15 23Q50 33 85 23',putih,6)+ulang(5,i=>garis('M'+(25+i*12.5)+' 38L'+(31+i*9.5)+' 80','#52667788',3))
const ikon={
 about:nara,appabout:bulat(50,50,44,laut)+bulat(50,29,7,putih)+garis('M43 46H50V73M41 73H59',putih,8),
 files:folder('files'),terminal:layar(garis('M22 34L36 47L22 60','#85ffbf',6)+garis('M47 61H68',putih)),
 notes:lapis(kertas,11,8,78,84,10)+kotak(11,8,78,20,6,emas)+ulang(4,i=>kotak(19,39+i*12,60,2,1,'#abb3b7'))+pensil,
 calculator:lapis(gelap,14,5,72,90,15)+kotak(22,14,56,17,5,'#b4d0c2')+ulang(9,i=>bulat(31+i%3*19,44+Math.floor(i/3)*18,7.5,i%3===2?emas:baja)),
 calendar:lapis(kertas,9,11,82,81,12)+kotak(9,11,82,24,6,merah)+kotak(24,4,7,18,3,baja)+kotak(69,4,7,18,3,baja)+garis('M26 54L35 47V77M49 48H72L55 78',tinta,7),
 settings:roda,peluncur:lapis(kertas)+[merah,emas,'url(#a)',laut].map((c,i)=>kotak(19+i%2*34,19+(i>1?34:0),28,28,10,c)).join(''),
 sampah:tong(false),penuh:tong(true),clock:jam,
 photos:putar(-9,lapis(kertas,8,9,84,82,5)+kotak(14,15,72,60,2,laut)+bulat(63,34,12,emas)+bidang('M14 64L35 36L60 75H14Z','#137b78')+bidang('M25 75L66 47L86 65V75Z',tinta)),
 monitor:layar(garis('M13 50H31L40 28L53 68L64 42L71 50H86','#4eeab4')),
 store:bidang('M15 28H85L93 91H7Z','url(#u)')+garis('M32 33V25A18 18 0 1 1 68 25V33',tinta,7)+garis('M33 55Q50 83 67 55',putih,6),
 mail:lapis(laut,4,17,92,67,11)+bidang('M7 78L50 40L93 78Z',kertas)+bidang('M6 24L50 62L94 24Z','#1b61a9')+bidang('M6 22L50 55L94 22Z',putih),
 player:cakram+putar(-12,bidang('M66 55L96 72L66 89Z',putih)),editor:lembar+pensil,passwords:kunci,
 camera:kotak(30,9,40,20,6,gelap)+lapis(baja,3,19,94,64,11)+kotak(3,35,94,38,1,gelap)+bulat(84,28,4,'#ec4431')+lensa,
 reminders:lapis(kertas,12,6,76,88,13)+[merah,laut,emas].map((c,i)=>bulat(30,28+22*i,8,c)+kotak(44,26+22*i,33,4,2,tinta)).join(''),
 contacts:lapis('#b06940',11,7,77,86,12)+kotak(19,8,4,84,2,'#854326')+bulat(53,37,14,'#ffd998')+bidang('M30 74Q53 32 76 74Z','#ffd998')+kotak(82,20,9,20,3,merah)+kotak(82,41,9,20,3,laut),
 backup:jam+garis('M14 37A39 39 0 1 1 14 66M7 16L13 40L32 30','#11af81',9),
 cleaner:putar(33,kotak(45,-1,10,65,5,'#b75f31')+bidang('M33 50H67L83 88H17Z',emas)+kotak(30,50,40,12,4,merah)),
 disks:lapis(baja,13,5,74,90,9)+bulat(50,41,30,kertas)+bulat(50,41,10,gelap)+bidang('M43 46L78 70L69 80Z',tinta),
 databases:ulang(3,i=>'<ellipse cx="50" cy="'+(35+i*22)+'" rx="36" ry="14" fill="#15527b"/>'+kotak(14,18+i*22,72,17,0,laut)+'<ellipse cx="50" cy="'+(18+i*22)+'" rx="36" ry="13" fill="#c6f1ff"/>'),
 installer:bidang('M9 39H91V81L50 96L9 81Z',emas)+bidang('M50 56L91 39V81L50 96Z','#b26224')+garis('M50 10V50M34 35L50 51L66 35','#166497',10),
 machines:putar(-6,layar(kotak(13,21,74,51,3,laut)))+kotak(38,38,60,51,8,gelap)+kotak(43,43,50,40,4,'url(#p)'),
 'remote-desk':layar(garis('M21 37H76L64 26M79 59H24L36 70','#66dcf0',6)),
 screenshots:lapis('url(#p)')+garis('M22 39V23H38M62 23H78V39M22 61V77H38M62 77H78V61',putih)+bulat(50,50,16,putih),
 recorder:bulat(50,50,44,kertas)+bulat(50,50,38,tinta)+bulat(50,50,28,merah),
 scanner:lembar+kotak(4,38,92,45,9,baja)+kotak(13,56,74,16,4,tinta)+kotak(17,62,66,4,2,'#6dffaf'),
 studio:lapis(gelap)+garis('M32 32L16 50L32 68M68 32L84 50L68 68','#82dcff',6)+garis('M57 24L43 76','#ffad54',6),
 logs:lapis(gelap,11,8,78,84,8)+ulang(5,i=>kotak(21,22+i*13,6,5,2,i===2?merah:emas)+kotak(34,22+i*13,45-i%3*7,5,2,baja)),
 forcequit:bidang('M30 5H70L95 30V70L70 95H30L5 70V30Z',merah)+garis('M31 31L69 69M31 69L69 31',putih,9),
 help:bulat(50,50,44,'url(#u)')+garis('M33 37C33 10 81 20 63 45Q50 53 50 60',putih,9)+bulat(50,76,5,putih),
 imager:cakram+garis('M50 29V67M36 54L50 68L64 54',putih,7),
 sysinfo:lapis('url(#a)',17,17,66,66,6)+ulang(4,i=>putar(i*90,ulang(5,j=>kotak(24+12*j,6,5,14,1,baja))))+kotak(27,27,46,46,6,gelap)+kotak(36,36,28,28,3,baja),
 sysprobe:putar(-45,kotak(43,48,14,52,6,gelap)+bulat(50,37,34,baja)+bulat(50,37,28,laut)+garis('M30 37H41L47 23L54 50L60 37H71',putih,4)),
 fonts:putar(-7,lapis(kertas)+garis('M23 76L49 23L75 76M34 59H65M18 76H32M66 76H82',tinta,6)),
 characters:lapis('url(#p)')+bulat(50,50,32,emas)+bulat(39,42,4,tinta)+bulat(61,42,4,tinta)+garis('M35 57Q50 76 65 57',tinta,4),
 androidstart:lapis(gelap,22,3,56,94,10)+kotak(27,10,46,74,5,'url(#a)')+segitiga+bulat(50,90,3,putih),
 pdf:lembar+kotak(5,51,90,32,5,merah)+garis('M21 75V59H32V67H21M43 59H50Q62 67 50 75H43ZM68 75V59H80M68 67H77',putih,3.5)
}
const wadah=isi=>'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round"><defs>'+
 arsir('b','#ffffff','#899baa')+arsir('k','#fff','#e4e7eb')+arsir('l','#8ee9ff','#1978d3')+arsir('m','#ff9063','#e53729')+arsir('e','#ffe89a','#f69b18')+arsir('g','#414854','#10141e')+arsir('u','#88bcff','#384ecd')+arsir('a','#81f5c7','#008876')+arsir('p','#edafff','#8446bf')+'</defs>'+isi+'</svg>'
async function buat(){
 fs.mkdirSync('mesin/assets/map',{recursive:true})
 fs.writeFileSync('panduan/logo.svg',wadah(nara)+'\n')
 const daftar=[]
 async function simpan(nama,isi){
  const svg=Buffer.from(wadah(isi))
  await gambar(svg).png().toFile(nama+'.png')
  daftar.push({input:await gambar(svg).resize(88).png().toBuffer(),left:16+120*(daftar.length%8),top:16+120*Math.floor(daftar.length/8)})
 }
 for(const nama of require('../artemis/daftar.json'))await simpan('artemis/assets/'+nama,ikon[nama])
 for(const jenis of Object.keys(simbol).filter(j=>j!=='files'))await simpan('mesin/assets/map/'+jenis,folder(jenis))
 fs.copyFileSync('artemis/assets/about.png','mesin/assets/mascot/lambang.png')
 await gambar({create:{width:960,height:840,channels:3,background:'#e4edf1'}}).composite(daftar).png().toFile('panduan/ikon.png')
}
buat()

