// Wspólne narzędzia testów: serwer z kopią gry, przeglądarka i proste sterowanie nią.
import {spawn} from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const kodGry = () => {
  const s = fs.readFileSync(path.join(ROOT, process.env.GRA || 'index.html'), 'utf8');
  return {s, js: s.slice(s.indexOf('<script>\n{') + 8, s.lastIndexOf('</script>'))};
};

const PODGLAD = `window.DBG={get G(){return G},set G(v){G=v},get best(){return best},get zag(){return zag},get moje(){return moje},get drzwi(){return drzwi},get monetki(){return monetki},get okr(){return okruchy},get prezenty(){return prezenty},get atr(){return atr},get grid(){return grid},get W(){return W},get D(){return D},get mode(){return mode},set seedNow(v){seedNow=v},set mojKd(v){mojKd=v},get pisz(){return pisz},set pisz(v){pisz=v},get wers(){return wers},iskraPoz,otw,odp,kod,ocen,pytania,PYT,waga,wynik,kinoStart,kinoRys,norm,get WER(){return WER},get FINW(){return FINW},get PELW(){return PELW},get obraza(){return obraza},get zBoku(){return zBoku},get KTO(){return KTO},POST,postOf,sprOf,pole,sees,freeSpot,solid,cell,me,look,build,referee,ruszaj,ai,ren,botP};`;

function zamien(s, a, b) {
  if (s.split(a).length !== 2) throw new Error('Kopia testowa: oczekiwano dokładnie jednego wystąpienia: ' + a);
  return s.replace(a, () => b);
}

// solo: bez sieci; w przeciwnym razie prawdziwy przekaźnik MQTT
export function serwer({solo = true} = {}) {
  let s = zamien(kodGry().s, 'let prev=performance.now()', PODGLAD + 'let prev=performance.now()');
  if (solo) s = zamien(s, 'else publicRoom();', "else net='test';");
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(s); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({url: `http://127.0.0.1:${srv.address().port}/`, close: () => srv.close()})));
}

function przegladarka() {
  if (process.env.CHROME) return process.env.CHROME;
  const base = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(os.homedir(), '.cache/ms-playwright');
  const l = fs.globSync(base + '/chromium*/*/{chrome-headless-shell,headless_shell,chrome}').filter(f => fs.statSync(f).isFile());
  l.sort((a, b) => b.includes('headless') - a.includes('headless'));
  if (l[0]) return l[0];
  for (const n of ['chromium', 'google-chrome', 'chromium-browser'])
    for (const d of process.env.PATH.split(':')) if (fs.existsSync(path.join(d, n))) return path.join(d, n);
  throw new Error('Nie znaleziono Chromium. Zobacz docs/testy.md');
}

export async function open(url, w = 1000, h = 620) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'chowany-'));
  const br = spawn(przegladarka(), ['--headless', '--remote-debugging-port=0', '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--user-data-dir=' + prof, 'about:blank'], {stdio: 'ignore'});
  let page;
  for (let i = 0; i < 60 && !page; i++) {
    await sleep(300);
    try {
      const port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page');
    } catch {}
  }
  if (!page) { br.kill(); throw new Error('Przeglądarka nie wystartowała'); }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let n = 0;
  const wait = {}, errs = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/favicon/.test(m.params.entry.url || '')) errs.push(m.params.entry.text);
    wait[m.id]?.(m.result); delete wait[m.id];
  };
  const c = (method, params = {}) => new Promise(r => { wait[++n] = r; ws.send(JSON.stringify({id: n, method, params})); });
  const ev = async expression => {
    const r = await c('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const size = (width, height) => c('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 800});
  await c('Runtime.enable'); await c('Log.enable'); await size(w, h);
  await c('Page.navigate', {url});
  return {
    c, ev, errs, size,
    text: id => ev(`document.getElementById('${id}').innerText.replace(/\\n+/g,' | ')`),
    until: async (e, sek = 30) => { for (const t = Date.now(); Date.now() - t < sek * 1000; await sleep(150)) if (await ev(e) === true) return true; return false; },
    wpisz: async (tx, id = 'zagi') => { await ev(`document.getElementById('${id}').focus();document.getElementById('${id}').value='';1`); await c('Input.insertText', {text: tx}); await ev(`document.getElementById('${id}').form.requestSubmit();1`); },
    shot: async f => fs.writeFileSync(f, Buffer.from((await c('Page.captureScreenshot')).data, 'base64')),
    close: async () => { const k = new Promise(r => br.once('exit', r)); br.kill(); await k; fs.rmSync(prof, {recursive: true, force: true, maxRetries: 5, retryDelay: 200}); },
  };
}

let zle = 0;
export function spr(nazwa, ok, info = '') { console.log((ok ? 'OK   ' : 'BŁĄD ') + nazwa + (info !== '' ? ': ' + info : '')); if (!ok) zle++; }
export const koniec = () => { console.log(zle ? `\nBłędy: ${zle}` : '\nWszystko w porządku'); process.exit(zle ? 1 : 0); };
