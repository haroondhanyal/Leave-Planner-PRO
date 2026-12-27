import { Router } from 'express';
import { createCrudRouter } from '../../shared/crud-router.js';
import { listRecords } from '../../shared/store.js';
export const balancesRouter = Router();
balancesRouter.get('/employee/:employeeId', async (req, res, next) => { try { res.json((await listRecords('balances')).filter((item) => item.employeeId === req.params.employeeId)); } catch (error) { next(error); } });
balancesRouter.use('/', createCrudRouter('balances'));
