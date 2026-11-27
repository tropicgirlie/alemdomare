import { answerScholarship } from '../lib/scholarship-answer.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').end();
  try {
    const { status, body } = await answerScholarship(req.body);
    return res.status(status).json(body);
  } catch {
    return res.status(503).json({ error: 'A leitura não terminou. Tente novamente ou consulte o edital oficial.' });
  }
}
