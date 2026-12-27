import { Router } from 'express';
import { listRecords } from '../../shared/store.js';
export const dashboardRouter = Router();
dashboardRouter.get('/', async (_req, res, next) => { try { const [employees, leaves] = await Promise.all([listRecords('employees'), listRecords('leaveRequests')]); const approved = leaves.filter((x) => x.status === 'Approved'); res.json({ employees: employees.length, pending: leaves.filter((x) => x.status === 'Pending').length, approved: approved.length, rejected: leaves.filter((x) => x.status === 'Rejected').length, approvedDays: approved.reduce((sum, x) => sum + Number(x.days ?? 0), 0) }); } catch (error) { next(error); } });
