import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getMongoDb, isMongoConfigured } from './_lib/mongo.js';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  if (!isMongoConfigured()) {
    return res.status(200).json({ ok: false, configured: false, database: 'not_configured' });
  }
  try {
    const db = await getMongoDb();
    await db.command({ ping: 1 });
    return res.status(200).json({ ok: true, configured: true, database: 'mongodb' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'MongoDB connection error';
    return res.status(500).json({ ok: false, configured: true, error: message });
  }
}
