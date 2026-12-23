import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

const FeedbackContext = createContext(null);

export function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const toast = useCallback(
    (message, type = 'success') => showToast(message, type),
    [showToast]
  );

  const confirm = useCallback((options) => {
    const opts = typeof options === 'string' ? { message: options } : options;
    return new Promise((resolve) => {
      setDialog({
        title: opts.title || 'Are you sure?',
        message: opts.message || '',
        confirmLabel: opts.confirmLabel || 'Confirm',
        cancelLabel: opts.cancelLabel || 'Cancel',
        danger: opts.danger ?? false,
        resolve,
      });
    });
  }, []);

  const handleDialogChoice = (accepted) => {
    if (dialog?.resolve) {
      dialog.resolve(accepted);
    }
    setDialog(null);
  };

  return (
    <FeedbackContext.Provider value={{ toast, showToast, confirm }}>
      {children}

      {/* Floating Toasts */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[120] flex flex-col items-center gap-2 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
        >
          {toasts.map((t) => {
            const Icon = t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
            const style =
              t.type === 'error'
                ? 'border-red-500/40 text-red-600 dark:text-red-300'
                : t.type === 'info'
                  ? 'border-[var(--border-default)] text-[var(--text-primary)]'
                  : 'border-[var(--accent-primary)]/40 text-[var(--accent-primary)]';

            return (
              <div
                key={t.id}
                className={`pointer-events-auto w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-md border shadow-lg text-xs sm:text-sm font-medium ${style}`}
              >
                <Icon size={16} className="shrink-0" />
                <span className="flex-1 text-[var(--text-primary)]">{t.message}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  className="p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirm Dialog */}
      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => handleDialogChoice(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  dialog.danger
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                    : 'bg-[var(--bg-elevated)] text-[var(--accent-primary)]'
                }`}
              >
                <AlertTriangle size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-bold text-[var(--text-primary)] leading-snug">
                  {dialog.title}
                </h3>
                {dialog.message && (
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {dialog.message}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                data-sfx="close"
                onClick={() => handleDialogChoice(false)}
                className="px-4 py-2 rounded-xl border border-[var(--border-default)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
              >
                {dialog.cancelLabel}
              </button>
              <button
                type="button"
                data-sfx={dialog.danger ? 'close' : 'open'}
                onClick={() => handleDialogChoice(true)}
                className={`px-4 py-2 rounded-xl text-sm font-medium text-white transition-opacity hover:opacity-90 cursor-pointer ${
                  dialog.danger ? 'bg-red-600' : 'bg-[var(--accent-primary)]'
                }`}
              >
                {dialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    return {
      toast: () => {},
      showToast: () => {},
      confirm: async (opts) => window.confirm(typeof opts === 'string' ? opts : opts?.message || 'Are you sure?'),
    };
  }
  return ctx;
}
