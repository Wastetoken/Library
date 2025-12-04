import React, { createContext, useState, useCallback, useContext, ReactNode } from 'react';

// Define the shape of a single toast
interface Toast {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error';
}

// Define the shape of the context value
interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, type?: 'info' | 'success' | 'error') => void;
}

// Create the context with a default undefined value
const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Custom hook for easy consumption of the context
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// The provider component that will wrap the application
export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: 'info' | 'success' | 'error' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const value = { toasts, showToast };

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
};
