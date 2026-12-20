// Reconnaissance de la récitation dans le navigateur : modèle Whisper « tiny » affiné sur le Coran (Tarteel), format ONNX.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.web.min.js';
env.allowLocalModels = false;
const MODEL = 'omartariq612/whisper-tiny-ar-quran-onnx';
let p = null;
export function load(onProgress) {
  if (!p) p = pipeline('automatic-speech-recognition', MODEL, {
    device: 'wasm',
    dtype: { encoder_model: 'q8', decoder_model_merged: 'q4' },
    progress_callback: onProgress,
  }).catch(e => { p = null; throw e; });
  return p;
}
export async function transcribe(audio, onProgress) {
  const asr = await load(onProgress);
  const opts = { chunk_length_s: 30, stride_length_s: 5 };
  try { return (await asr(audio, { ...opts, language: 'arabic', task: 'transcribe' })).text; }
  catch (e) { return (await asr(audio, opts)).text; }
}
