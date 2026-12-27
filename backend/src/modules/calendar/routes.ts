import { Router } from 'express';
import { listRecords } from '../../shared/store.js';
export const calendarRouter = Router();
calendarRouter.get('/', async (req, res, next) => { try { const [leaves, holidays] = await Promise.all([listRecords('leaveRequests'), listRecords('holidays')]); const from = String(req.query.from ?? '0000-01-01'); const to = String(req.query.to ?? '9999-12-31'); const events = [...leaves.filter((x) => String(x.start) <= to && String(x.end) >= from).map((x) => ({ ...x, kind: 'leave' })), ...holidays.filter((x) => String(x.date) >= from && String(x.date) <= to).map((x) => ({ ...x, kind: 'holiday' }))]; res.json(events); } catch (error) { next(error); } });
