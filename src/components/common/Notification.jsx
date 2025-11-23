import React from 'react';
import { AlertCircle, Check, Info, AlertTriangle, X } from 'lucide-react';

const iconMap = {
  success: Check,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colorMap = {
  success: 'bg-green-50 text-green-700 border-green-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
};

export const Notification = ({ message, type = 'success', onClose }) => {
  const Icon = iconMap[type] || Check;
  
  return (
    <div className={`${colorMap[type]} border rounded-lg p-4 flex items-center gap-3 animate-pulse`}>
      <Icon size={20} />
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-auto hover:opacity-70 transition"
      >
        <X size={18} />
      </button>
    </div>
  );
};