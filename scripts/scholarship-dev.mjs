// Loopback-only companion API for the existing localhost:8074 static preview.
import http from 'node:http';
import { answerScholarship } from '../lib/scholarship-answer.mjs';

const origins = ['http://localhost:8074', 'http://127.0.0.1:8074'];
http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (req.url !== '/api/scholarship-answer' || (origin && !origins.includes(origin))) {
    res.writeHead(404).end(); return;
  }
  if (origin) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
  if (req.method !== 'POST') { res.writeHead(405).end(); return; }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 6000) { res.writeHead(413).end(); return; }
      chunks.push(chunk);
    }
    let input;
    try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { res.writeHead(400).end(); return; }
    const { status, body } = await answerScholarship(input, { local: true });
    res.writeHead(status).end(JSON.stringify(body));
  } catch {
    res.writeHead(503).end(JSON.stringify({ error: 'A consulta não terminou. Verifique se o Ollama está disponível ou abra o edital oficial.' }));
  }
}).listen(8075, '127.0.0.1', () => console.log('API local de bolsas em http://127.0.0.1:8075'));
