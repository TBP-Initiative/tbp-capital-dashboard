'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CheckCircle, AlertTriangle, X, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  toast: (type: ToastType, message: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });
export const useToast = () => useContext(ToastContext);

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = nextId++;
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const remove = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  const icon = (type: ToastType) => {
    switch (type) {
      case 'success': return <CheckCircle size={14} className="text-green-400" />;
      case 'error': return <AlertTriangle size={14} className="text-red-400" />;
      case 'info': return <Info size={14} className="text-gold-400" />;
    }
  };

  const border = (type: ToastType) => {
    switch (type) {
      case 'success': return 'border-green-500/30';
      case 'error': return 'border-red-500/30';
      case 'info': return 'border-gold-500/30';
    }
  };

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
        {toasts.map(t => (
          <div key={t.id} className={`bg-[#111D36] border ${border(t.type)} rounded-lg px-4 py-3 shadow-card flex items-start gap-3 animate-in slide-in-from-right`}>
            {icon(t.type)}
            <p className="text-xs text-[#F8F9FB] flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-[#3A4A6B] hover:text-[#8492AB]"><X size={12} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
