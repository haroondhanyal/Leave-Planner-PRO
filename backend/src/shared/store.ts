import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import type { CollectionName, Database, Entity } from './types.js';

const emptyDatabase: Database = { employees: [], leaveRequests: [], leaveTypes: [], holidays: [], balances: [], notifications: [], auditLogs: [], users: [], settings: [] };
const filePath = resolve(process.env.DATA_FILE ?? 'data/leave-planner.json');
let writeQueue: Promise<void> = Promise.resolve();

async function readDatabase(): Promise<Database> {
  try {
    const parsed = JSON.parse(await readFile(filePath, 'utf8')) as Partial<Database>;
    return { ...emptyDatabase, ...parsed };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return { ...emptyDatabase };
  }
}
async function saveDatabase(db: Database) {
  writeQueue = writeQueue.then(async () => {
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, JSON.stringify(db, null, 2), 'utf8');
  });
  await writeQueue;
}
export async function listRecords(collection: CollectionName) { return (await readDatabase())[collection]; }
export async function getRecord(collection: CollectionName, id: string) { return (await listRecords(collection)).find((item) => item.id === id) ?? null; }
export async function createRecord(collection: CollectionName, value: Record<string, unknown>) {
  const db = await readDatabase();
  const now = new Date().toISOString();
  const item: Entity = { ...value, id: typeof value.id === 'string' && value.id ? value.id : randomUUID(), createdAt: now };
  db[collection].unshift(item);
  await saveDatabase(db);
  return item;
}
export async function updateRecord(collection: CollectionName, id: string, changes: Record<string, unknown>) {
  const db = await readDatabase();
  const index = db[collection].findIndex((item) => item.id === id);
  if (index < 0) return null;
  const item = { ...db[collection][index], ...changes, id, updatedAt: new Date().toISOString() };
  db[collection][index] = item;
  await saveDatabase(db);
  return item;
}
export async function deleteRecord(collection: CollectionName, id: string) {
  const db = await readDatabase();
  const index = db[collection].findIndex((item) => item.id === id);
  if (index < 0) return null;
  const [removed] = db[collection].splice(index, 1);
  await saveDatabase(db);
  return removed;
}
export async function appendAudit(action: string, collection: CollectionName, recordId: string, actor = 'demo-admin') {
  return createRecord('auditLogs', { action, collection, recordId, actor, at: new Date().toISOString() });
}
