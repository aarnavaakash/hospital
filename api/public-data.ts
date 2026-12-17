import type { VercelRequest, VercelResponse } from '@vercel/node';
import { COLLECTIONS, getMongoDb, isMongoConfigured } from './_lib/mongo.js';
import { DEFAULT_DOCTORS, ensureSeededDoctors } from './_lib/seedDoctors.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isMongoConfigured()) {
    return res.status(200).json({
      configured: false,
      doctors: DEFAULT_DOCTORS,
      facilityNotes: {},
    });
  }

  try {
    const db = await getMongoDb();
    const doctors = await ensureSeededDoctors(db);
    const noteDocs = await db
      .collection(COLLECTIONS.facilities)
      .find({}, { projection: { _id: 0 } })
      .toArray();

    const facilityNotes: Record<string, string> = {};
    for (const item of noteDocs) {
      if (item.facilityId && typeof item.note === 'string') {
        facilityNotes[item.facilityId as string] = item.note;
      }
    }

    return res.status(200).json({
      configured: true,
      doctors,
      facilityNotes,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Database read failed';
    return res.status(500).json({ error: message });
  }
}
