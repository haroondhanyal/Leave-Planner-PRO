import { Router } from 'express';
import { z } from 'zod';
import { listRecords, updateRecord, appendAudit } from '../../shared/store.js';
export const approvalsRouter = Router();
approvalsRouter.get('/', async (_req, res, next) => { try { res.json((await listRecords('leaveRequests')).filter((item) => item.status === 'Pending')); } catch (error) { next(error); } });
approvalsRouter.post('/:id/action', async (req, res, next) => { try { const parsed = z.object({ action: z.enum(['Approved', 'Rejected', 'Changes requested']), comment: z.string().optional() }).safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: 'Choose a valid approval action', details: parsed.error.flatten() }); const item = await updateRecord('leaveRequests', req.params.id, { status: parsed.data.action, approvalComment: parsed.data.comment ?? '', approvedAt: new Date().toISOString() }); if (!item) return res.status(404).json({ error: 'Leave request not found' }); await appendAudit('approval-' + parsed.data.action.toLowerCase().replaceAll(' ', '-'), 'leaveRequests', item.id); res.json(item); } catch (error) { next(error); } });
