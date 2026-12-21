import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const akar=fileURLToPath(new URL('../mesin/server/', import.meta.url))
const kelompok=[
  'livestart','dock_model','keyboard_default','launcher_grid_model','locale_dates',
  'locales','menubar_model','snap','window_menu_model','wallpaper_model',
  'windowbuttons','theme_supports','i18n_plural','theme_mode',
  'theme_focus_model','theme_stack_model','theme_keys_model','window_corners',
  'theme_child_model','theme_carry_model','wallpaper_gallery'
]
execFileSync(process.execPath,[...(process.platform==='win32'?['--experimental-loader',new URL('./jalur.mjs',import.meta.url).href]:[]),'--test',
  ...kelompok.map(nama=>'tests/'+nama+'_test.mjs')],{cwd:akar,stdio:'inherit'})
