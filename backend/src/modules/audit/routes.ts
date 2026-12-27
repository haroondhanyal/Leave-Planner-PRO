import { Router } from 'express';
import { listRecords } from '../../shared/store.js';
export const auditRouter = Router();
auditRouter.get('/', async (_req, res, next) => { try { res.json(await listRecords('auditLogs')); } catch (error) { next(error); } });
