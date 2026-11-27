import { loadBuffer } from 'cheerio';
import '../bolsas-data.js';

export const catalog = globalThis.AdM_BOLSAS;
export const normalize = text => text.replace(/\s+/gu, ' ').trim();
const byteLimit = 5 * 1024 * 1024;
const cache = new Map();

async function fetchSource(url) {
  const origin = new URL(url);
  let next = origin;
  const signal = AbortSignal.timeout(12000);
  for (let hops = 0; hops < 5; hops++) {
    const response = await fetch(next, { redirect: 'manual', signal });
    if (response.status >= 300 && response.status < 400 && response.headers.has('location')) {
      await response.body?.cancel();
      next = new URL(response.headers.get('location'), next);
      if (next.protocol !== 'https:' || next.port || next.username || next.password ||
          next.hostname.replace(/^www\./, '') !== origin.hostname.replace(/^www\./, '')) break;
      continue;
    }
    if (!response.ok || !response.body || Number(response.headers.get('content-length')) > byteLimit) {
      await response.body?.cancel();
      throw new Error('Source unavailable');
    }
    let size = 0;
    const chunks = [];
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > byteLimit) throw new Error('Source exceeds size limit');
      chunks.push(chunk);
    }
    return { bytes: Buffer.concat(chunks), type: response.headers.get('content-type') || '' };
  }
  throw new Error('Unsupported source redirect');
}

export async function extractSource({ bytes, type }) {
  let text;
  if (bytes.subarray(0, 5).toString() === '%PDF-') {
    const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const task = getDocument({ data: Uint8Array.from(bytes), useSystemFonts: false, isEvalSupported: false });
    try {
      const pdf = await task.promise;
      if (pdf.numPages > 100) throw new Error('PDF exceeds page limit');
      const pages = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const content = await (await pdf.getPage(i)).getTextContent();
        const pageText = normalize(content.items.map(item => item.str || '').join(' '));
        if (!pageText) throw new Error('PDF page has no readable text');
        pages.push(pageText);
      }
      text = pages.join('\n\n');
    } finally {
      await task.destroy();
    }
  } else {
    if (!type.includes('html')) throw new Error('Unsupported source format');
    const $ = loadBuffer(bytes);
    $('script,style,noscript,template,nav,footer,svg,input,select,textarea,[role=navigation]').remove();
    const body = $('main,[role=main]').first();
    const article = body.length ? body : $('body');
    article.find('p,div,section,li,h1,h2,h3,h4,tr,td,th,br').prepend('\n').append('\n');
    text = article.text().split(/\n/).map(normalize).filter(Boolean).join('\n');
  }
  if (text.length < 150 || /^(just a moment|access denied|verify you are human)/i.test(text.trim())) {
    throw new Error('No readable description');
  }
  return text;
}

async function readDocument(url) {
  const cached = cache.get(url);
  if (cached && cached.expires > Date.now()) return cached.value;
  const text = await extractSource(await fetchSource(url));
  const value = { url, text };
  cache.set(url, { expires: Date.now() + 3600000, value });
  return value;
}

export async function readScholarship(program) {
  const urls = [...new Set([program.url, program.terms, program.calendar].filter(Boolean))];
  const reads = await Promise.allSettled(urls.map(readDocument));
  const documents = [];
  const missing = [];
  for (const [index, result] of reads.entries()) {
    if (result.status === 'fulfilled') documents.push(result.value);
    else missing.push(urls[index]);
  }
  const basis = documents.length === 0 ? 'listing' : missing.length ? 'partial' : 'official';
  if (!documents.length) {
    documents.push({ url: program.url, text: [program.name, program.provider, program.destination,
      program.who, program.funding, program.action, program.status].filter(Boolean).join('\n') });
  }
  return { basis, documents, missing };
}
