import { listRecords } from '../../shared/store.js';

export async function checkLeaveDates(employeeId: string, start: string, end: string, halfDay = false) {
  if (end < start) return { valid: false as const, error: 'End date must be on or after start date' };
  const leaves = await listRecords('leaveRequests');
  const overlaps = leaves.some((item) => item.employeeId === employeeId && item.status !== 'Rejected' && String(item.start) <= end && String(item.end) >= start);
  if (overlaps) return { valid: false as const, error: 'This employee already has a leave request in those dates' };
  const holidays = new Set((await listRecords('holidays')).map((item) => String(item.date)));
  let workingDays = 0;
  for (let date = new Date(`${start}T12:00:00`), last = new Date(`${end}T12:00:00`); date <= last; date.setDate(date.getDate() + 1)) {
    const key = date.toISOString().slice(0, 10);
    if (date.getDay() !== 0 && date.getDay() !== 6 && !holidays.has(key)) workingDays++;
  }
  if (workingDays === 0) return { valid: false as const, error: 'The selected range has no working days' };
  if (halfDay) workingDays = Math.max(0.5, workingDays - 0.5);
  return { valid: true as const, workingDays };
}
