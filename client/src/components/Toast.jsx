import { AlertCircle, CheckCircle2, X } from 'lucide-react';

function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  const isError = toast.type === 'error';

  return (
    <div className={`toast ${isError ? 'toast-error' : 'toast-success'}`} role="status">
      {isError ? <AlertCircle aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification" title="Dismiss">
        <X aria-hidden="true" />
      </button>
    </div>
  );
}

export default Toast;
