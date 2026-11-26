import { createContext, useContext, useState } from 'react';
import * as Toast from '@radix-ui/react-toast';
import { Cross2Icon, CheckCircledIcon } from '@radix-ui/react-icons';
import './Toast.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = (title, description = '') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, description }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      <Toast.Provider swipeDirection="right" duration={3200}>
        {children}
        {toasts.map((t) => (
          <Toast.Root
            key={t.id}
            className="rf-toast-root"
            onOpenChange={(open) => {
              if (!open) removeToast(t.id);
            }}
          >
            <div className="rf-toast-icon">
              <CheckCircledIcon width={18} height={18} />
            </div>
            <div className="rf-toast-content">
              <Toast.Title className="rf-toast-title">{t.title}</Toast.Title>
              {t.description && (
                <Toast.Description className="rf-toast-desc">{t.description}</Toast.Description>
              )}
            </div>
            <Toast.Close className="rf-toast-close" aria-label="Close">
              <Cross2Icon width={14} height={14} />
            </Toast.Close>
          </Toast.Root>
        ))}
        <Toast.Viewport className="rf-toast-viewport" />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
