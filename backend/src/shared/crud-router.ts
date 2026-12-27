import { Router } from 'express';
import { z } from 'zod';
import { appendAudit, createRecord, deleteRecord, getRecord, listRecords, updateRecord } from './store.js';
import type { CollectionName } from './types.js';

const objectSchema = z.record(z.string(), z.unknown());
export function createCrudRouter(collection: CollectionName) {
  const router = Router();
  router.get('/', async (_req, res, next) => { try { res.json(await listRecords(collection)); } catch (error) { next(error); } });
  router.get('/:id', async (req, res, next) => { try { const item = await getRecord(collection, req.params.id); if (!item) return res.status(404).json({ error: 'Record not found' }); res.json(item); } catch (error) { next(error); } });
  router.post('/', async (req, res, next) => { try { const parsed = objectSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: 'Body must be a JSON object', details: parsed.error.flatten() }); const item = await createRecord(collection, parsed.data); await appendAudit('created', collection, item.id); res.status(201).json(item); } catch (error) { next(error); } });
  router.patch('/:id', async (req, res, next) => { try { const parsed = objectSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: 'Body must be a JSON object', details: parsed.error.flatten() }); const item = await updateRecord(collection, req.params.id, parsed.data); if (!item) return res.status(404).json({ error: 'Record not found' }); await appendAudit('updated', collection, item.id); res.json(item); } catch (error) { next(error); } });
  router.delete('/:id', async (req, res, next) => { try { const item = await deleteRecord(collection, req.params.id); if (!item) return res.status(404).json({ error: 'Record not found' }); await appendAudit('deleted', collection, item.id); res.json({ deleted: true, id: item.id }); } catch (error) { next(error); } });
  return router;
}
