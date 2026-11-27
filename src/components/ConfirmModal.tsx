import {AlertTriangle} from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040812]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#2a3f5c] bg-[#0f1929] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#3b1d2b] border border-[#713d50] text-[#ffc3cb] shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3
              id="confirm-modal-title"
              className="text-lg font-semibold text-[#edf5ff]"
            >
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-[#9fb2ca] leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-[#2d4c6e] bg-[#13263d] text-sm font-medium text-[#dce9f7] hover:bg-[#1a3352] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl border border-[#713d50] bg-[#4a2132] text-sm font-semibold text-[#ffd1d7] hover:bg-[#5e293f] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
