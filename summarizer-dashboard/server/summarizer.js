import got from 'got';

/**
 * Attempt 1: Free SMMRY API (optional key)
 * Attempt 2: Local lightweight summarizer using the extracted plain text
 */
export async function summarizeFromUrl(url, fallbackPlainText = '') {
  try {
    const params = new URLSearchParams();
    if (process.env.SMMRY_API_KEY) params.set('SM_API_KEY', process.env.SMMRY_API_KEY);
    params.set('SM_URL', url);
    params.set('SM_WITH_BREAK', '');
    params.set('SM_LENGTH', '7');

    const smmryUrl = `https://api.smmry.com/?${params.toString()}`;
    const data = await got(smmryUrl, { timeout: { request: 15000 } }).json();

    if (data?.sm_api_error) throw new Error(`SMMRY error: ${data.sm_api_message || data.sm_api_error}`);
    const content = (data?.sm_api_content || '').split('[BREAK]').map(t => t.trim()).filter(Boolean);
    if (content.length) {
      return {
        provider: 'smmry',
        sentences: content,
        title: data?.sm_api_title || ''
      };
    }
  } catch (e) {}

  const local = localSummarize(fallbackPlainText || '');
  return { provider: 'local', sentences: local, title: '' };
}

function localSummarize(text, maxSentences = 7) {
  if (!text) return [];
  const sentences = text
    .split(/(?<=[.!?])\s+(?=[A-Z“"(\[])/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  if (sentences.length <= maxSentences) return sentences;

  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const stop = new Set('the of and a to in is it that for on as with was were are be by this from at or an not have has had you your we they he she which their its but if can will would should could into more also other than been may one new about'.split(' '));
  const freq = new Map();
  for (const w of words) { if (!stop.has(w)) freq.set(w, (freq.get(w) || 0) + 1); }

  const scoreSentence = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).reduce((acc, w) => acc + (freq.get(w) || 0), 0);
  const scored = sentences.map((s, i) => ({ i, s, score: scoreSentence(s) }));
  scored.sort((a, b) => b.score - a.score);

  const top = new Set(scored.slice(0, maxSentences).map(x => x.i));
  return sentences.filter((_s, i) => top.has(i));
}
