import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-on-surface text-surface px-8 py-2 font-body text-label-lg border border-outline/40 whitespace-nowrap animate-fade-in pointer-events-none"
    >
      <Check className="w-4 h-4 text-primary-container shrink-0" strokeWidth={2.25} />
      <span>{toastMessage}</span>
    </div>
  );
}
