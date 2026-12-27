import { useState } from 'react';
import { Check, ChevronDown, UserRound } from 'lucide-react';
import { accountRoles } from '../roles';

export default function RolePicker({ value, onChange, label = 'Choose account role' }: { value: string; onChange: (role: string) => void; label?: string }) {
  const [open, setOpen] = useState(false);
  const selected = accountRoles.find(item => item.name === value);
  const SelectedIcon = selected?.icon ?? UserRound;

  return <div className="role-picker">
    <button type="button" className="role-picker-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(current => !current)}>
      <span className="role-option-icon"><SelectedIcon size={16} /></span>
      <span className="role-picker-copy"><b>{selected?.name ?? value}</b><small>{selected?.detail ?? 'Workspace access role'}</small></span>
      <ChevronDown size={15} />
    </button>
    {open && <div className="role-picker-menu" role="listbox" aria-label={label}>
      {accountRoles.map(item => {
        const ItemIcon = item.icon;
        return <button type="button" role="option" aria-selected={value === item.name} key={item.name} className={value === item.name ? 'selected' : ''} onClick={() => { onChange(item.name); setOpen(false); }}>
          <span className="role-option-icon"><ItemIcon size={16} /></span>
          <span className="role-picker-copy"><b>{item.name}</b><small>{item.detail}</small></span>
          {value === item.name && <Check size={15} />}
        </button>;
      })}
    </div>}
  </div>;
}
