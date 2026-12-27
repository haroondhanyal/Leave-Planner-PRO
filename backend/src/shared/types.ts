export type Entity = { id: string; createdAt: string; updatedAt?: string; [key: string]: unknown };
export type CollectionName = 'employees' | 'leaveRequests' | 'leaveTypes' | 'holidays' | 'balances' | 'notifications' | 'auditLogs' | 'users' | 'settings';
export type Database = Record<CollectionName, Entity[]>;
export type ApiError = { error: string; details?: unknown };
