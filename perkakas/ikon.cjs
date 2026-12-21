const gambar = require('sharp')
const berkas = require('node:fs')
const lambang = '<path fill="#ffcf89" d="M50 10 88 84 61 74 49 43 34 78 12 86Z"/><circle fill="#fff6db" cx="49" cy="79" r="8"/>'
const bentuk = {
about:lambang, appabout:lambang,
files:'M15 31H40L48 40H85V76H15Z M15 48H85',
terminal:'M22 30L43 50 22 70 M50 70H78',
notes:'M23 23H77V77H23Z M23 39H77 M36 52H64 M36 64H55',
calculator:'M22 34H42 M32 24V44 M58 34H78 M23 58L41 76 M23 76L41 58 M58 61H78 M58 72H78',
calendar:'M20 29H80V78H20Z M20 43H80 M35 20V35 M65 20V35 M39 55H60L46 71',
settings:'M20 31H80 M20 50H80 M20 69H80 M35 25V37 M66 44V56 M46 63V75',
peluncur:'M21 21H43V43H21Z M57 21H79V43H57Z M21 57H43V79H21Z M57 57H79V79H57Z',
sampah:'M20 31H80 M39 22H61 M28 32L33 79H67L72 32 M43 45V65 M57 45V65',
penuh:'M20 31L78 20 M39 19L58 15 M28 36L33 79H67L72 36 M43 45V65 M57 45V65',
photos:'M20 24H80V76H20Z M20 65L40 45 55 60 65 50 80 65 M62 36H63',
clock:'M50 19A31 31 0 1 0 50.01 19 M50 31V51L64 60',
monitor:'M15 54H32L43 28 55 74 66 47H85',
store:'M24 35H76L81 79H19Z M38 42V31A12 12 0 0 1 62 31V42',
mail:'M17 27H83V73H17Z M18 30L50 53 82 30',
player:'M35 21L78 50 35 79Z',
editor:'M23 77L28 58 66 20 80 34 42 72Z M57 29L71 43',
passwords:'M25 44H75V78H25Z M35 43V34A15 15 0 0 1 65 34V43 M50 58V65',
camera:'M18 35H34L41 25H59L66 35H82V75H18Z M50 41A13 13 0 1 0 50.01 41',
reminders:'M21 50L42 70 79 29',
contacts:'M50 20A14 14 0 1 0 50.01 20 M21 76Q50 36 79 76Z',
backup:'M24 37A29 29 0 1 1 23 63 M22 20V39H40 M50 35V52L64 58',
cleaner:'M29 42L56 65 41 81 13 59Z M43 53L74 18',
disks:'M23 23H77L85 74H15Z M18 56H82 M64 65H70',
databases:'M23 30C23 12 77 12 77 30S23 48 23 30V70C23 87 77 87 77 70V30 M23 50C23 67 77 67 77 50',
installer:'M50 17V57 M30 38L50 58 70 38 M21 60V77H79V60',
machines:'M16 23H84V67H16Z M50 67V79 M35 79H65',
'remote-desk':'M16 22H84V65H16Z M42 46L72 57 60 62 55 78Z',
screenshots:'M21 40V21H40 M60 21H79V40 M79 60V79H60 M40 79H21V60 M38 38H62V62H38Z',
recorder:'M20 45V55 M35 28V72 M50 18V82 M65 35V65 M80 45V55',
scanner:'M20 42L70 20 M19 50H81V75H19Z M34 62H65',
studio:'M19 30H61V70H19Z M61 45L82 32V68L61 55',
logs:'M21 27H79 M21 43H64 M21 59H79 M21 75H52',
forcequit:'M29 29L71 71 M71 29L29 71',
help:'M32 38C32 12 69 13 69 36Q69 45 50 54V59 M50 74V75',
imager:'M20 21H80V79H20Z M35 21V41H65V21 M34 79V58H66V79',
sysinfo:'M50 19A31 31 0 1 0 50.01 19 M46 46H51V68 M44 68H58 M51 33V34',
sysprobe:'M43 19A24 24 0 1 0 43.01 19 M61 61L80 80',
fonts:'M23 76L48 23H52L77 76 M33 59H67',
characters:'M20 32H80 M50 20V32 M32 32Q40 63 76 76 M66 32Q56 62 23 76',
androidstart:'M22 59A28 28 0 0 1 78 59V70H22Z M33 36L25 22 M67 36L75 22 M40 51V52 M60 51V52',
pdf:'M26 18H59L75 34V82H26Z M58 18V35H75 M38 48H62 M38 61H55'
}
const palet=['#398e96 #11525f','#ed9062 #b3412b','#88a993 #236351','#687d9d #313755','#d69839 #995420','#446278 #132b3a']
let nomor=0
for(const [nama,jalur] of Object.entries(bentuk)){
 const [atas,bawah]=palet[({files:0,terminal:5,notes:4,calendar:1,settings:3,about:5,peluncur:2,photos:2})[nama]??(nomor++%6)].split(' ')
 const isi=jalur.startsWith('<')?jalur:'<path d="'+jalur+'" stroke="#fff8e8" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/>'
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><defs><linearGradient id="a" x2=".2" y2="1"><stop stop-color="'+atas+'"/><stop offset="1" stop-color="'+bawah+'"/></linearGradient></defs><rect x="2" y="2" width="96" height="96" rx="26" fill="url(#a)" stroke="#ffffff" stroke-opacity=".38" stroke-width="2"/>'+isi+'</svg>'
 gambar(Buffer.from(svg)).png().toFile('artemis/assets/'+nama+'.png')
 if(nama==='about')berkas.writeFileSync('panduan/logo.svg',svg)
}
berkas.writeFileSync('artemis/daftar.json',JSON.stringify(Object.keys(bentuk),null,2)+'\n')
