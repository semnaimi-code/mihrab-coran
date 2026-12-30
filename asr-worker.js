// Reconnaissance vocale dans le navigateur (modèles Whisper au format ONNX) : la voix ne quitte pas l'appareil.
// Ce fichier tourne à part (« worker ») pour que le micro continue d'enregistrer pendant le calcul.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
env.allowLocalModels = false;
const MODELS = {
  // Coran : Whisper « tiny » affiné sur le Coran (Tarteel)
  coran: { id: 'omartariq612/whisper-tiny-ar-quran-onnx', dtype: { encoder_model: 'q8', decoder_model_merged: 'q4' } },
  // Invocations : Whisper « base » d'OpenAI, multilingue
  ar: { id: 'onnx-community/whisper-base', dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' } },
};
let p = null, cur = null;
async function load(onProgress, key = 'coran') {
  // un seul modèle en mémoire à la fois (important sur iPhone)
  if (p && cur !== key) { const old = p; p = null; try { await (await old).dispose(); } catch (e) {} }
  if (!p) {
    cur = key;
    p = pipeline('automatic-speech-recognition', MODELS[key].id, {
      device: 'wasm', dtype: MODELS[key].dtype, progress_callback: onProgress,
    }).catch(e => { p = null; throw e; });
  }
  return p;
}
async function transcribe(audio, onProgress, key = 'coran') {
  const asr = await load(onProgress, key);
  const opts = { chunk_length_s: 30, stride_length_s: 5 };
  try { return (await asr(audio, { ...opts, language: 'arabic', task: 'transcribe' })).text; }
  catch (e) { return (await asr(audio, opts)).text; }
}
onmessage = async ({ data: { id, op, audio, key } }) => {
  const prog = x => postMessage({ id, prog: { status: x.status, file: x.file, progress: x.progress, total: x.total } });
  try {
    const out = op === 'load' ? (await load(prog, key), true) : await transcribe(audio, prog, key);
    postMessage({ id, out });
  } catch (e) { postMessage({ id, err: String(e && e.message || e) }); }
};
