import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartItem } from './CartItem';
import { Button } from '../common/Button';
import { formatPrice } from '../../utils/helpers';

export const CartModal = ({ cart, onCheckout, onClose }) => {
  return (
    <div className="max-w-7xl mx-auto mt-4 px-6">
      <div className="bg-white rounded-xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingCart size={24} />
            Shopping Cart ({cart.items?.length || 0} items)
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition text-2xl"
          >
            ✕
          </button>
        </div>

        {!cart.items || cart.items.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-3 mb-4">
              {cart.items.map((item, idx) => (
                <CartItem key={idx} item={item} />
              ))}
            </div>

            <div className="border-t pt-4">
              <p className="text-lg font-bold text-gray-900 mb-4">
                Total: {formatPrice(cart.totalPrice || 0)}
              </p>
              <Button
                onClick={onCheckout}
                variant="success"
                className="w-full"
              >
                Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};