// Pont entre la page et asr-worker.js (la reconnaissance vocale tourne à part pour ne pas bloquer le micro).
let w = null, n = 0;
const wait = new Map();
function fail(e) { for (const x of wait.values()) x.rej(e); wait.clear(); if (w) w.terminate(); w = null; }
function ask(op, onProgress, key, audio) {
  if (!w) {
    w = new Worker(new URL('./asr-worker.js', import.meta.url), { type: 'module' });
    w.onerror = e => fail(new Error(e.message || 'reconnaissance indisponible'));
    w.onmessage = ({ data: d }) => {
      const x = wait.get(d.id); if (!x) return;
      if (d.prog) { if (x.onProgress) x.onProgress(d.prog); return; }
      wait.delete(d.id); d.err ? x.rej(new Error(d.err)) : x.res(d.out);
    };
  }
  return new Promise((res, rej) => { const id = ++n; wait.set(id, { res, rej, onProgress }); w.postMessage({ id, op, key, audio }); });
}
export const load = (onProgress, key = 'coran') => ask('load', onProgress, key);
export const transcribe = (audio, onProgress, key = 'coran') => ask('transcribe', onProgress, key, audio);
