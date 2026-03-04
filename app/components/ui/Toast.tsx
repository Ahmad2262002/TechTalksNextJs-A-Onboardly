'use client';

import React from 'react';
import { Toaster, toast as hotToast } from 'react-hot-toast';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

// Custom toast component for consistent styling
const ToastContent = ({ 
  message, 
  type,
  toastId
}: { 
  message: string; 
  type: 'success' | 'error' | 'warning' | 'info';
  toastId: string;
}) => {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-500',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: AlertCircle,
      iconColor: 'text-red-500',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: AlertTriangle,
      iconColor: 'text-yellow-500',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: Info,
      iconColor: 'text-blue-500',
    },
  };

  const style = styles[type];
  const Icon = style.icon;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg border ${style.bg} ${style.border} ${style.text} shadow-lg w-96 min-w-[384px]`}>
      <Icon className={`${style.iconColor} flex-shrink-0 mt-0.5`} size={20} />
      <p className="flex-1 text-sm font-medium break-words">{message}</p>
      <button
        onClick={() => hotToast.dismiss(toastId)}
        className={`${style.text} hover:opacity-70 transition-opacity flex-shrink-0`}
        aria-label="Close notification"
      >
        <X size={18} />
      </button>
    </div>
  );
};

// Toast Provider Component - Add to your root layout
export const ToastProvider: React.FC = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        duration: 5000,
        style: {
          background: 'transparent',
          boxShadow: 'none',
          padding: 0,
        },
      }}
    />
  );
};



export const toast = {
  success: (message: string) => {
    hotToast.custom((t) => <ToastContent message={message} type="success" toastId={t.id} />);
  },
  error: (message: string) => {
    hotToast.custom((t) => <ToastContent message={message} type="error" toastId={t.id} />);
  },
  warning: (message: string) => {
    hotToast.custom((t) => <ToastContent message={message} type="warning" toastId={t.id} />);
  },
  info: (message: string) => {
    hotToast.custom((t) => <ToastContent message={message} type="info" toastId={t.id} />);
  },
  



  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return hotToast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    });
  },
};

export default toast;