import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getAuthFromRequest } from './_lib/auth.js';
import { COLLECTIONS, getMongoDb, isMongoConfigured } from './_lib/mongo.js';

const VALID_STATUSES = new Set(['Pending Confirmation', 'Confirmed', 'Completed', 'Cancelled']);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!isMongoConfigured()) {
    return res.status(503).json({ error: 'MongoDB is not configured on the server.' });
  }

  const db = await getMongoDb();
  const col = db.collection(COLLECTIONS.appointments);

  if (req.method === 'GET') {
    const auth = getAuthFromRequest(req);
    if (!auth) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const query = auth.role === 'admin' ? {} : { mobileNumber: auth.identifier };
    const items = await col
      .find(query, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();

    return res.status(200).json({ appointments: items });
  }

  if (req.method === 'POST') {
    const body = (req.body || {}) as {
      patientName?: string;
      mobileNumber?: string;
      doctorId?: string;
      doctorName?: string;
      preferredDate?: string;
      healthConcern?: string;
    };

    const patientName = (body.patientName || '').trim();
    const mobileNumber = (body.mobileNumber || '').replace(/\D/g, '');
    const doctorId = (body.doctorId || '').trim();
    const doctorName = (body.doctorName || '').trim();
    const preferredDate = (body.preferredDate || '').trim();
    const healthConcern = (body.healthConcern || '').trim();

    if (patientName.length < 2 || mobileNumber.length !== 10 || !preferredDate || healthConcern.length < 3) {
      return res.status(400).json({ error: 'Invalid appointment inquiry details.' });
    }

    const newItem = {
      id: `APT-${Date.now().toString().slice(-6)}`,
      patientName,
      mobileNumber,
      doctorId,
      doctorName,
      preferredDate,
      healthConcern,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };

    await col.insertOne({ ...newItem });

    // Ensure patient record exists in patients collection
    const patientsCol = db.collection(COLLECTIONS.patients);
    const existingPatient = await patientsCol.findOne({ mobileNumber });
    if (!existingPatient) {
      await patientsCol.insertOne({
        id: `PAT-${Date.now().toString().slice(-6)}`,
        name: patientName,
        mobileNumber,
        assignedDoctor: doctorName,
        lastVisitDate: preferredDate,
        notes: `Appointment inquiry: ${healthConcern}`,
        createdAt: new Date().toISOString(),
      });
    }

    return res.status(201).json({ appointment: newItem });
  }

  if (req.method === 'PATCH') {
    const auth = getAuthFromRequest(req);
    if (!auth || auth.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const body = (req.body || {}) as {
      id?: string;
      status?: string;
      staffNote?: string;
    };

    if (!body.id || !body.status || !VALID_STATUSES.has(body.status)) {
      return res.status(400).json({ error: 'Valid appointment id and status are required.' });
    }

    const updateFields: Record<string, string> = { status: body.status };
    if (body.staffNote !== undefined) {
      updateFields.staffNote = body.staffNote;
    }

    await col.updateOne({ id: body.id }, { $set: updateFields });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
