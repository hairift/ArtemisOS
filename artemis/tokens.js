import { lordosWallpapers as koleksi } from '@lordos/sdk'
export const accents = { azul:'#2374a4', violeta:'#865394', rosa:'#b94465', naranja:'#b65325', verde:'#117769', grafito:'#546567' }
export const wallpapers = [
  ...Object.entries({rinjani:'Rinjani',orbit:'Orbit',arus:'Arus',rona:'Rona'}).map(([id,nama])=>({
    id,category:'gradients',name:nama,src:'assets/'+id+'.jpg',thumb:'assets/'+id+'-mini.jpg'
  })),
  {id:'senja',category:'gradients',name:'Selat Senja',src:'assets/senja.jpg',thumb:'assets/kecil.jpg'},...koleksi.filter(item=>item.category!=='signature')]
export function makeTheme({mode:modeWarna,accent:pilihan,effects:efek}) {
  const gelap=modeWarna==='dark'
  const aksen=accents[pilihan]?pilihan:'verde'
  const tinta=gelap?'#f8f5ea':'#122e32'
  const garis=gelap?'#34494b':'#d9dfd9'
  return {
    mode:modeWarna,accent:gelap && aksen==='verde'?'#4bb6a5':accents[aksen],accentName:aksen,accents,wallpapers,effects:efek,
    text:tinta,textDim:gelap?'#b2c6c4':'#516563',windowBg:gelap?'#142529':'#fdfdfd',
    sidebarBg:gelap?'#192f33':'#e9eff5',separator:garis,hover:gelap?'#2a4346':'#e4eee9',
    control:gelap?'#354b4d':'#e1e8e3',inputBg:gelap?'#1d3336':'#ffffff',
    menuBg:efek?'rgba(9,28,48,0.75)':'#102e34',menuText:'#fff9eb',menuTextDim:'#bdd0ce',menuHover:'#395859',
    panelBg:gelap?'#1d3437':'#faf9f2',windowBorder:garis,titleBg:gelap?'#1c3336':'#f4f7fb',
    dockBg:efek?'rgba(38,65,88,0.64)':'#142d32',dockBorder:'rgba(246,247,221,0.3)',
    lightOff:gelap?'#506565':'#c5cec9',scrollThumb:'#839795',scrollThumbHover:'#62827c',blur:efek?26:0
  }
}
