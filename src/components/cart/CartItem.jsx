import React from 'react';
import { formatPrice } from '../../utils/helpers';

export const CartItem = ({ item }) => {
  return (
    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
      <div>
        <p className="font-semibold text-gray-900">
          {item.itemId?.image} {item.itemId?.name}
        </p>
        <p className="text-sm text-gray-600">
          {formatPrice(item.price)} x {item.quantity}
        </p>
      </div>
      <p className="font-bold text-gray-900">
        {formatPrice(item.price * (item.quantity || 1))}
      </p>
    </div>
  );
};