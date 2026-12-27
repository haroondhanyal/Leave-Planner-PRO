import { Building2, Eye, ShieldCheck, UserRound, Users, type LucideIcon } from 'lucide-react';

export type AccountRole = 'HR Administrator' | 'Line Manager' | 'Department Head' | 'Employee' | 'Read-only Auditor';

export const accountRoles: { name: AccountRole; icon: LucideIcon; detail: string }[] = [
  { name: 'HR Administrator', icon: ShieldCheck, detail: 'Manage the full workspace' },
  { name: 'Line Manager', icon: Users, detail: 'Review team leave and coverage' },
  { name: 'Department Head', icon: Building2, detail: 'Review department activity' },
  { name: 'Employee', icon: UserRound, detail: 'Manage your own leave' },
  { name: 'Read-only Auditor', icon: Eye, detail: 'View records and reports' },
];
