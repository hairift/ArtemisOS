// Periksa pose Nara di tur, pencarian kosong dan informasi sistem.
(function () {
  const sdk = globalThis.__lordos.require('@lordos/sdk');
  const P = globalThis.__appScene;
  const log = (s) => lord.log(`APP-SCENE ${s}`);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const box = (id) => { const l = lord.getLayout(id); return l && l[2] > 0 && l[3] > 0 ? l : null; };
  const step = (what, ok, extra) => log(`${what} ${ok ? 'done' : 'missing'}${extra ? ` (${extra})` : ''}`);
  // the image nodes on screen whose source is a Nara render, with their size
  const daftarNara = () => {
    const out = [];
    for (const [id, src] of P.images) if (/^asset:mascot\/nara-/.test(src) && box(id)) out.push(`${src.slice(13)}@${Math.round(box(id)[2])}`);
    return out;
  };
  let n = 0;
  const shot = async (name) => {
    n++;
    await sleep(800);
    const id = await sdk.media.screenshot('screenshots');
    const r = id ? await sdk.media.saveImage(id, `${lord.fs.home()}/shot-${n}.png`, { format: 'png' }) : null;
    log(`shot ${n} ${name} ${r && r.ok !== false ? 'saved' : 'failed'}`);
  };
  const front = async (app, args, w, h) => {
    for (const x of sdk.windows.get() || []) if (x.app !== app) sdk.wm.close?.(x.id);
    sdk.wm.open(app, { args });
    await sleep(2500);
    const win = (sdk.windows.get() || []).find((x) => x.app === app);
    if (win) { sdk.wm.resize(win.id, w, h); sdk.wm.center(win.id); }
    await sleep(1500);
  };
  (async () => {
    await sleep(2500);
    await front('help', { tour: true, nonce: 1 }, 760, 560);
    let seen = daftarNara();
    step('the tour shows Nara waving', seen.some((s) => s.startsWith('nara-sapa.png@120')), seen.join(' '));
    await shot('tour-wave');
    await front('help', { article: 'no-such-article', nonce: 2 }, 760, 560);
    seen = daftarNara();
    step('an empty state shows Nara confused', seen.some((s) => s.startsWith('nara-cari.png@112')), seen.join(' '));
    await shot('empty-confused');
    // the brand kit's pictures (docs/brand/mascot/screens): Calendar without its service and the installer's welcome;
    // reported, not checked (the service and the installer depend on the machine)
    await front('calendar', {}, 960, 600);
    log(`calendar: ${daftarNara().join(' ') || 'no Nara'}`);
    await shot('calendar-unavailable');
    await front('installer', {}, 900, 640);
    log(`installer: ${daftarNara().join(' ') || 'no Nara'}`);
    await shot('installer-welcome');
    await front('about', {}, 640, Math.min(820, lord.screen.height - 110));   // the avatar is at the bottom: SCENE_SIZE=1280x1000 shows it whole
    seen = daftarNara();
    step('Halaman Tentang menampilkan perisai Nara', seen.some((s) => s.startsWith('nara-jaga.png@32')), seen.join(' '));
    await shot('about-avatar');
    log('done');
  })();
})();
