import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getAuthFromRequest } from './_lib/auth.js';
import { COLLECTIONS, getMongoDb, isMongoConfigured } from './_lib/mongo.js';
import { ensureSeededDoctors } from './_lib/seedDoctors.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!isMongoConfigured()) {
    return res.status(503).json({ error: 'MongoDB is not configured on the server.' });
  }

  const resource = String(req.query.resource || '');
  const db = await getMongoDb();

  // Public contact inquiry submission
  if (resource === 'contacts' && req.method === 'POST') {
    const body = (req.body || {}) as {
      name?: string;
      mobileNumber?: string;
      subject?: string;
      message?: string;
    };
    const name = (body.name || '').trim();
    const mobileNumber = (body.mobileNumber || '').replace(/\D/g, '');
    const message = (body.message || '').trim();

    if (name.length < 2 || mobileNumber.length !== 10 || message.length < 4) {
      return res.status(400).json({ error: 'Invalid contact inquiry fields.' });
    }

    const newContact = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      name,
      mobileNumber,
      subject: (body.subject || '').trim() || 'General Hospital Inquiry',
      message,
      createdAt: new Date().toISOString(),
      resolved: false,
    };

    await db.collection(COLLECTIONS.contacts).insertOne({ ...newContact });
    return res.status(201).json({ contactInquiry: newContact });
  }

  // All other operations require admin role
  const auth = getAuthFromRequest(req);
  if (!auth || auth.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  // Bulk initial admin load
  if (resource === 'all' && req.method === 'GET') {
    const [patients, contactInquiries, emergencyLogs, deskAccounts, doctors] = await Promise.all([
      db.collection(COLLECTIONS.patients).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray(),
      db.collection(COLLECTIONS.contacts).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray(),
      db.collection(COLLECTIONS.emergency).find({}, { projection: { _id: 0 } }).sort({ timestamp: -1 }).toArray(),
      db.collection(COLLECTIONS.accounts).find({}, { projection: { _id: 0 } }).sort({ date: -1 }).toArray(),
      ensureSeededDoctors(db),
    ]);

    return res.status(200).json({
      patients,
      contactInquiries,
      emergencyLogs,
      deskAccounts,
      doctors,
    });
  }

  if (resource === 'patients' && req.method === 'POST') {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = String(body.name || '').trim();
    const mobileNumber = String(body.mobileNumber || '').replace(/\D/g, '');
    if (!name || mobileNumber.length !== 10) {
      return res.status(400).json({ error: 'Valid patient name and 10-digit mobile number required.' });
    }
    const record = {
      id: `PAT-${Date.now().toString().slice(-6)}`,
      name,
      mobileNumber,
      age: body.age ? String(body.age) : undefined,
      gender: body.gender ? String(body.gender) : undefined,
      lastVisitDate: body.lastVisitDate ? String(body.lastVisitDate) : undefined,
      notes: body.notes ? String(body.notes) : undefined,
      createdAt: new Date().toISOString(),
    };
    await db.collection(COLLECTIONS.patients).insertOne({ ...record });
    return res.status(201).json({ patient: record });
  }

  if (resource === 'contacts' && req.method === 'PATCH') {
    const { id, resolved } = (req.body || {}) as { id?: string; resolved?: boolean };
    if (!id || typeof resolved !== 'boolean') {
      return res.status(400).json({ error: 'Invalid contact update payload.' });
    }
    await db.collection(COLLECTIONS.contacts).updateOne({ id }, { $set: { resolved } });
    return res.status(200).json({ ok: true });
  }

  if (resource === 'doctors' && req.method === 'POST') {
    const body = (req.body || {}) as Record<string, unknown>;
    const doctor = {
      id: `dr-${Date.now()}`,
      name: String(body.name || '').trim(),
      qualification: String(body.qualification || '').trim(),
      specialization: String(body.specialization || '').trim(),
      department: String(body.department || 'General Medicine'),
      experienceDetails: Array.isArray(body.experienceDetails) ? body.experienceDetails : [],
      photoUrl: String(body.photoUrl || '/images/hero-doctor.jpg'),
      isPlaceholderPhoto: Boolean(body.isPlaceholderPhoto),
      availabilityNote: String(body.availabilityNote || 'Contact hospital desk to confirm timings'),
    };
    if (!doctor.name || !doctor.qualification || !doctor.specialization) {
      return res.status(400).json({ error: 'Doctor name, qualification, and specialization are required.' });
    }
    await db.collection(COLLECTIONS.doctors).insertOne({ ...doctor });
    return res.status(201).json({ doctor });
  }

  if (resource === 'doctors' && req.method === 'PATCH') {
    const { id, availabilityNote } = (req.body || {}) as { id?: string; availabilityNote?: string };
    if (!id || typeof availabilityNote !== 'string') {
      return res.status(400).json({ error: 'Invalid doctor availability payload.' });
    }
    await db.collection(COLLECTIONS.doctors).updateOne({ id }, { $set: { availabilityNote } });
    return res.status(200).json({ ok: true });
  }

  if (resource === 'emergency' && req.method === 'POST') {
    const body = (req.body || {}) as Record<string, unknown>;
    const entry = {
      id: `EMG-${Date.now().toString().slice(-6)}`,
      callerName: String(body.callerName || '').trim(),
      mobileNumber: String(body.mobileNumber || 'Walk-in'),
      concern: String(body.concern || '').trim(),
      handledBy: String(body.handledBy || auth.name),
      status: body.status === 'Attended' ? 'Attended' : 'Active',
      timestamp: new Date().toISOString(),
    };
    await db.collection(COLLECTIONS.emergency).insertOne({ ...entry });
    return res.status(201).json({ emergencyLog: entry });
  }

  if (resource === 'emergency' && req.method === 'PATCH') {
    const { id, status } = (req.body || {}) as { id?: string; status?: string };
    if (!id || (status !== 'Active' && status !== 'Attended')) {
      return res.status(400).json({ error: 'Invalid emergency update payload.' });
    }
    await db.collection(COLLECTIONS.emergency).updateOne({ id }, { $set: { status } });
    return res.status(200).json({ ok: true });
  }

  if (resource === 'accounts' && req.method === 'POST') {
    const body = (req.body || {}) as Record<string, unknown>;
    const item = {
      id: `ACC-${Date.now().toString().slice(-6)}`,
      date: String(body.date || new Date().toISOString().split('T')[0]),
      patientOrTitle: String(body.patientOrTitle || '').trim(),
      category: String(body.category || 'Consultation'),
      type: body.type === 'Expense' ? 'Expense' : 'Income',
      amountInr: Number(body.amountInr || 0),
      note: body.note ? String(body.note) : undefined,
      createdAt: new Date().toISOString(),
    };
    if (!item.patientOrTitle || Number.isNaN(item.amountInr) || item.amountInr <= 0) {
      return res.status(400).json({ error: 'Valid title and positive INR amount required.' });
    }
    await db.collection(COLLECTIONS.accounts).insertOne({ ...item });
    return res.status(201).json({ deskAccountEntry: item });
  }

  if (resource === 'facilities' && req.method === 'PUT') {
    const { facilityId, note } = (req.body || {}) as { facilityId?: string; note?: string };
    if (!facilityId || typeof note !== 'string') {
      return res.status(400).json({ error: 'Invalid facility note payload.' });
    }
    await db
      .collection(COLLECTIONS.facilities)
      .updateOne(
        { facilityId },
        { $set: { facilityId, note, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: 'Unsupported resource or method.' });
}
