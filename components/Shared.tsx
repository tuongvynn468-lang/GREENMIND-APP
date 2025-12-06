
import React, { createContext, useContext, useState, useCallback } from 'react';
import { Loader2, CheckCircle, XCircle, Info } from 'lucide-react';

// --- BUTTON COMPONENT ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'social';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  isLoading = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "h-14 rounded-full font-display font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center text-lg disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-greenmind-primary text-white shadow-lg shadow-green-200 hover:bg-green-600",
    outline: "border-2 border-greenmind-primary text-greenmind-primary hover:bg-green-50",
    ghost: "text-greenmind-primary hover:bg-green-50",
    social: "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50",
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${width} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
      {isLoading ? "Đang xử lý..." : children}
    </button>
  );
};

// --- INPUT COMPONENT ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, leftIcon, rightIcon, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-sm font-bold text-gray-700 ml-1">{label}</label>}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        <input 
          className={`
            w-full h-14 rounded-full border bg-white text-base outline-none transition-colors
            ${leftIcon ? 'pl-12' : 'px-6'}
            ${rightIcon ? 'pr-12' : 'px-6'}
            ${error ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-greenmind-primary focus:ring-1 focus:ring-greenmind-primary'}
          `}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
    </div>
  );
};

export const Header: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-8">
    <h1 className="text-3xl font-display font-bold text-gray-800">{title}</h1>
    {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
  </div>
);

// --- TOAST SYSTEM ---
type ToastType = 'success' | 'error' | 'info';

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[90%] animate-slide-up">
          <div className={`
            px-6 py-3 rounded-full shadow-lg flex items-center gap-3 border font-bold text-sm
            ${toast.type === 'success' ? 'bg-white text-green-700 border-green-200' : 
              toast.type === 'error' ? 'bg-white text-red-700 border-red-200' : 
              'bg-gray-800 text-white border-gray-700'}
          `}>
            {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-green-500" />}
            {toast.type === 'error' && <XCircle className="w-5 h-5 text-red-500" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-blue-400" />}
            {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};
