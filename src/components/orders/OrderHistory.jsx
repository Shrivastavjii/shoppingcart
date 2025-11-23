import React from 'react';
import { History } from 'lucide-react';
import { OrderCard } from './OrderCard';

export const OrderHistory = ({ orders, onClose }) => {
  return (
    <div className="max-w-7xl mx-auto mt-4 px-6">
      <div className="bg-white rounded-xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <History size={24} />
            Order History
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition text-2xl"
          >
            ✕
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No orders yet</p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};