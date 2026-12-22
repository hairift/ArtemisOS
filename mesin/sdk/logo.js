// Pertahankan nama ekspor SDK untuk tema pihak ketiga.
import { createElement as h } from 'react'
import { View, Text, Image } from '@lordos/runtime'
import { useTheme } from './theme.js'

export function LordOSLogo({size:ukuran=64}) {
  return h(Image,{src:'asset:mascot/lambang.png',style:{width:ukuran,height:ukuran}})
}
export function LordOSGlyph({size:ukuran=16}) {
  return LordOSLogo({size:ukuran})
}
export function LordOSWordmark({size:ukuran=28,color:warna,crown:tanda=true}) {
  const tema=useTheme()
  return h(View,{style:{flexDirection:'row',alignItems:'center',direction:'ltr'}},
    tanda ? LordOSLogo({size:Math.round(ukuran*1.4)}) : null,
    h(Text,{style:{marginLeft:tanda?6:0,fontFamily:'brand',fontSize:ukuran,fontWeight:700,color:warna||tema.text}},'ArtemisOS'))
}
