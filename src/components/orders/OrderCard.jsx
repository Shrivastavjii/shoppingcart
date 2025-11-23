import React from 'react';
import { formatPrice } from '../../utils/helpers';
import { formatDate } from '../../utils/helpers';

export const OrderCard = ({ order }) => {
  const statusColors = {
    pending: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    completed: 'bg-green-50 border-green-200 text-green-700',
    cancelled: 'bg-red-50 border-red-200 text-red-700',
  };

  return (
    <div className={`p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-gray-900">
            Order ID: {order._id?.slice(0, 8)}...
          </p>
          <p className="text-sm text-gray-600">
            Items: {order.items?.length} | Total: {formatPrice(order.totalPrice)}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Date: {formatDate(order.createdAt)}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || statusColors.pending}`}>
          {order.status?.toUpperCase()}
        </span>
      </div>
    </div>
  );
};