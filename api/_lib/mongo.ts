import { Db, MongoClient } from 'mongodb';

const globalForMongo = globalThis as typeof globalThis & {
  _kkMongoClientPromise?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function getMongoDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (!globalForMongo._kkMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    globalForMongo._kkMongoClientPromise = client.connect().catch((err) => {
      globalForMongo._kkMongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await globalForMongo._kkMongoClientPromise;
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'kk_hospital';
  return client.db(dbName);
}

export const COLLECTIONS = {
  doctors: 'doctors',
  appointments: 'appointments',
  patients: 'patients',
  contacts: 'contact_inquiries',
  emergency: 'emergency_logs',
  accounts: 'desk_accounts',
  facilities: 'facility_notes',
} as const;
