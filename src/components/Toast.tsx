interface ToastProps {
  message: string | null;
}

export function Toast({message}: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 -translate-x-1/2 bottom-20 lg:bottom-6 z-40 max-w-[90vw] px-4 py-2.5 rounded-xl bg-[#14334b] border border-[#32688a] text-sm font-medium text-[#edf5ff] shadow-[0_14px_35px_rgba(0,0,0,0.45)] transition-opacity duration-150 pointer-events-none ${
        message ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {message ?? ''}
    </div>
  );
}
