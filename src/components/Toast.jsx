import { useOrder } from '../context/OrderContext';
import './Toast.css';

export default function Toast() {
  const { toast } = useOrder();

  if (!toast.show) return null;

  return (
    <div className="prime-toast-container" role="status" aria-live="polite" aria-atomic="true">
      <div className="prime-toast-card">
        <div className="prime-toast-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="prime-toast-content">
          <span className="prime-toast-title">{toast.message}</span>
          {toast.subtext && <span className="prime-toast-sub">{toast.subtext}</span>}
        </div>
      </div>
    </div>
  );
}