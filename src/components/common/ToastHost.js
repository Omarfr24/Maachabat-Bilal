'use client';

import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastHost() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;
  const Icon = toast.tone === 'error' ? AlertCircle : CheckCircle2;
  return (
    <div className={`toast ${toast.tone === 'error' ? 'error' : ''}`} role="status" aria-live="polite">
      <Icon size={18} />
      <span>{toast.message}</span>
      <button type="button" className="icon-btn" style={{ color: '#fff', marginInlineStart: 'auto' }} onClick={dismissToast} aria-label="إغلاق الإشعار">
        <X size={16} />
      </button>
    </div>
  );
}
