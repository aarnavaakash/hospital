import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getAuthFromRequest, signAuthToken } from './_lib/auth.js';
import { COLLECTIONS, getMongoDb, isMongoConfigured } from './_lib/mongo.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    const auth = getAuthFromRequest(req);
    if (!auth) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.status(200).json({ user: { role: auth.role, name: auth.name, identifier: auth.identifier } });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = (req.body || {}) as {
    mode?: string;
    email?: string;
    password?: string;
    name?: string;
    mobileNumber?: string;
  };

  if (body.mode === 'admin') {
    const normalizedEmail = (body.email || '').trim().toLowerCase();
    const expectedPasscode = process.env.ADMIN_PASSCODE?.trim() || 'kkadmin2026';
    const adminEmail = (process.env.ADMIN_EMAIL?.trim() || 'admin@kkhospital.in').toLowerCase();
    const inquiryEmail = (process.env.INQUIRY_EMAIL?.trim() || 'dharmendra@kkhospital.in').toLowerCase();

    if ((normalizedEmail === adminEmail || normalizedEmail === inquiryEmail) && body.password === expectedPasscode) {
      const user = {
        role: 'admin' as const,
        name:
          normalizedEmail === inquiryEmail
            ? 'Dharmendra Kumar (Inquiry Desk)'
            : 'Kunal Kumar Patel (Director • JDU Leader)',
        identifier: normalizedEmail,
      };
      const token = signAuthToken(user);
      return res.status(200).json({ user, token });
    }

    return res.status(401).json({
      error: 'Invalid staff credentials. Use the hospital admin email and passcode.',
    });
  }

  if (body.mode === 'patient') {
    const cleanPhone = (body.mobileNumber || '').replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }
    const displayName = (body.name || '').trim() || 'Patient Visitor';

    if (isMongoConfigured()) {
      try {
        const db = await getMongoDb();
        const patientsCol = db.collection(COLLECTIONS.patients);
        const existing = await patientsCol.findOne({ mobileNumber: cleanPhone });
        if (!existing) {
          await patientsCol.insertOne({
            id: `PAT-${Date.now().toString().slice(-6)}`,
            name: displayName,
            mobileNumber: cleanPhone,
            notes: 'Registered via Patient Portal',
            createdAt: new Date().toISOString(),
          });
        }
      } catch (err) {
        console.error('MongoDB patient upsert error:', err);
      }
    }

    const user = {
      role: 'patient' as const,
      name: displayName,
      identifier: cleanPhone,
    };
    const token = signAuthToken(user);
    return res.status(200).json({ user, token });
  }

  return res.status(400).json({ error: 'Invalid authentication mode.' });
}
