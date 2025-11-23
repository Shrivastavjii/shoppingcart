import React from 'react';
import { Button } from '../common/Button';
import { formatPrice } from '../../utils/helpers';

export const ProductCard = ({ item, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105 overflow-hidden">
      <div className="bg-gradient-to-br from-purple-100 to-indigo-100 p-8 flex items-center justify-center h-48 text-6xl">
        {item.image || '📦'}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            {formatPrice(item.price)}
          </span>

          <Button
            onClick={() => onAddToCart(item)}
            variant="primary"
            size="sm"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};