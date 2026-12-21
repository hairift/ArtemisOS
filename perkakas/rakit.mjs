import { readFileSync,writeFileSync,cpSync,existsSync,readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const revisi='1d476365ceaf2d8669acfa57d9c282992cebc2e0'
const baca=nama=>readFileSync(nama,'utf8')
if(!existsSync('mesin')){
  execFileSync('git',['init','mesin'])
  execFileSync('git',['-C','mesin','fetch','--depth=1','https://github.com/lordbasex/LordOS.git',revisi],{stdio:'inherit'})
  execFileSync('git',['-C','mesin','checkout','--detach',revisi])
}
if(!existsSync('mesin/tools/build-theme.mjs')) throw Error('Sumber mesin belum lengkap. Periksa unduhan di direktori mesin.')
if(!existsSync('mesin/node_modules/esbuild'))execFileSync('npm',['ci','--ignore-scripts','--no-audit','--no-fund'],{cwd:'mesin',stdio:'inherit',shell:process.platform==='win32'})
const tujuan='mesin/themes/artemis/'
cpSync('mesin/themes/default',tujuan,{recursive:true,filter:nama=>!nama.endsWith('assets')&&!nama.includes('.bundle.js')})
cpSync('artemis',tujuan,{recursive:true})
function sunting(nama,daftar){
  let teks=baca(tujuan+nama)
  for(const [lama,baru] of daftar){
    if(!teks.includes(lama))throw Error('Pola tidak ditemukan di '+nama+' → '+lama)
    teks=teks.replaceAll(lama,baru)
  }
  writeFileSync(tujuan+nama,teks)
}
const meta=JSON.parse(baca(tujuan+'theme.json'))
Object.assign(meta,{name:'ArtemisOS',author:'hairift',organization:'ArtemisOS',description:'Selat Senja dengan pengatur waktu fokus dan ikon Pendar.',wallpaper:{id:'senja'}})
delete meta.email
writeFileSync(tujuan+'theme.json',JSON.stringify(meta,null,2))
const ikon=JSON.parse(baca('artemis/daftar.json'))
for(const nama of readdirSync('mesin/apps')){
  if(existsSync('mesin/apps/'+nama+'/manifest.json')&&!ikon.includes(nama))throw Error('Ikon belum tersedia untuk '+nama)
}
sunting('index.jsx',[
 ["import { apps } from '@lordos/apps';",`import { apps as bawaan } from '@lordos/apps'
import { Fokus } from './Fokus.jsx'
import daftar from './daftar.json'
const gambar = nama => ({size: ukuran}) => <Image src={'assets/'+nama+'.png'} style={{width:ukuran,height:ukuran}}/>
const apps = bawaan.map(aplikasi=>daftar.includes(aplikasi.id)?{...aplikasi,Icon:gambar(aplikasi.id)}:aplikasi)
const Peluncur = gambar('peluncur')`],
 ['const MENU_H = 28','const MENU_H = 36'],
 ["['files', DOCK_LAUNCHER, 'terminal', 'calculator', 'settings', 'about']","[DOCK_LAUNCHER,'files','mail','calendar','notes','photos','player','terminal','store','settings']"],
 ['[...DOCK_ORDER, ...apps.filter((a) => a.dock && !DOCK_ORDER.includes(a.id)).map((a) => a.id)]','DOCK_ORDER'],
 ['Icon: LaunchpadIcon','Icon: Peluncur'],
 ['const desktopMenu = ({ x, y }) => [', `const [tampilFokus, tampilkanFokus] = useState(true)
  const desktopMenu = ({ x, y }) => [
    { label: tampilFokus ? "Sembunyikan waktu fokus" : "Tampilkan waktu fokus", onClick: () => tampilkanFokus(nilai => !nilai) },`],
 ['<WidgetDropTarget />','{!ga && <Fokus terlihat={tampilFokus} layar={main} />}<WidgetDropTarget />'],
 ['wallpaperIdFor(s, d)','wallpaperIdFor(s, d, "senja")']
])
sunting('components/Launchpad.jsx',[
 ['rgba(10,10,16,0.35)','rgba(6,34,38,0.76)'],['rgba(18,18,24,0.94)','#0a262b'],
 ['borderRadius: 14','borderRadius: 7'],['rgba(255,255,255,0.32)','rgba(15,129,118,0.95)'],
 ['fontSize: 13, fontWeight: 500', "fontFamily: 'brand', fontSize: 14, fontWeight: 500"]
])
sunting('components/MenuBar.jsx',[
 ['fontSize: 13, fontWeight: bold', "fontFamily: 'brand', fontSize: 14, fontWeight: bold"],
 ['<LordOSGlyph size={16} color={t.menuText} />','<TandaArtemis src="assets/about.png" style={{width:24,height:24}} />'],
 ['ANDROID_LOADING_APP, LordOSGlyph,','ANDROID_LOADING_APP, Image as TandaArtemis,'],
 ['"LordOS"','"ArtemisOS"'],["'LordOS'","'ArtemisOS'"]
])
sunting('components/Dock.jsx',[
 ['GAP = 8, PAD = 9, MARGIN = 6','GAP = 12, PAD = 12, MARGIN = 14'],
 ['<TrashIcon size={sizes[i]} full={trashFull} />','<Image src={trashFull?"assets/penuh.png":"assets/sampah.png"} style={{width:sizes[i],height:sizes[i]}} />']
])
sunting('components/Window.jsx',[
 ['TITLE_H = 40','TITLE_H = 44'],['#ff5f57','#ec775f'],['#febc2e','#e9b65d'],['#28c840','#52b99e'],['borderRadius: size / 2, direction','borderRadius: size * 0.32, direction']
])
const { denganIdentitas } = await import('./bahasa.mjs')
denganIdentitas(()=>execFileSync(process.execPath,['tools/build-theme.mjs','artemis','app-host','theme-host','sysapps'],{cwd:'mesin',stdio:'inherit'}))
