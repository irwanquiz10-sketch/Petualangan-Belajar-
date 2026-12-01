import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types/nusaquest';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[120] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none no-print"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const styleMap = {
          success: {
            bg: 'bg-[#1B4332] text-[#FDF6E3] border-[#2D6A4F]',
            icon: <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0" />,
          },
          error: {
            bg: 'bg-[#7F1D1D] text-white border-[#991B1B]',
            icon: <XCircle className="w-5 h-5 text-red-200 shrink-0" />,
          },
          warning: {
            bg: 'bg-[#FFFBEB] text-[#78350F] border-[#F59E0B]',
            icon: <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0" />,
          },
          info: {
            bg: 'bg-white text-[#1B4332] border-[#1B4332]/20',
            icon: <Info className="w-5 h-5 text-[#1B4332] shrink-0" />,
          },
        }[t.type];

        return (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg transition-all duration-200 ${styleMap.bg}`}
          >
            <div className="mt-0.5">{styleMap.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-snug">{t.title}</p>
              {t.message && <p className="text-xs opacity-90 mt-0.5 leading-relaxed">{t.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Tutup notifikasi"
              className="p-1 rounded-lg opacity-75 hover:opacity-100 transition-opacity shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
