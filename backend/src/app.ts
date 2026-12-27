import cors from 'cors';
import express from 'express';
import { auditRouter } from './modules/audit/routes.js';
import { approvalsRouter } from './modules/approvals/routes.js';
import { balancesRouter } from './modules/balances/routes.js';
import { calendarRouter } from './modules/calendar/routes.js';
import { dashboardRouter } from './modules/dashboard/routes.js';
import { employeesRouter } from './modules/employees/routes.js';
import { holidaysRouter } from './modules/holidays/routes.js';
import { leaveTypesRouter } from './modules/leave-types/routes.js';
import { leaveRequestsRouter } from './modules/leave-requests/routes.js';
import { notificationsRouter } from './modules/notifications/routes.js';
import { reportsRouter } from './modules/reports/routes.js';
import { settingsRouter } from './modules/settings/routes.js';
import { usersRouter } from './modules/users/routes.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));
  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'leave-planner-api' }));
  app.use('/api/dashboard', dashboardRouter);
  app.use('/api/employees', employeesRouter);
  app.use('/api/leave-requests', leaveRequestsRouter);
  app.use('/api/approvals', approvalsRouter);
  app.use('/api/calendar', calendarRouter);
  app.use('/api/balances', balancesRouter);
  app.use('/api/leave-types', leaveTypesRouter);
  app.use('/api/holidays', holidaysRouter);
  app.use('/api/reports', reportsRouter);
  app.use('/api/notifications', notificationsRouter);
  app.use('/api/audit', auditRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/settings', settingsRouter);
  app.use((req, res) => res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` }));
  return app;
}
