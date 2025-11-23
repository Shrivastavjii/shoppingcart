import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { ProductCard } from './ProductCard';
import { CartModal } from '../cart/CartModal';
import { OrderHistory } from '../orders/OrderHistory';
import { Notification } from '../common/Notification';
import { Loader } from '../common/Loader';
import { useAuthContext } from '../../context/AuthContext';
import { useCartContext } from '../../context/CartContext';
import { useNotification } from '../../hooks/useNotification';
import { itemService } from '../../services/items';
import { orderService } from '../../services/orders';

export const ShoppingScreen = () => {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  const { logout } = useAuthContext();
  const { cart, addToCart } = useCartContext();
  const { notification, showNotification, hideNotification } = useNotification();

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await itemService.getItems();
      setItems(data);
    } catch (err) {
      showNotification('Failed to load items', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (item) => {
    try {
      await addToCart(item._id, 1);
      showNotification(`${item.name} added to cart!`, 'success');
    } catch (err) {
      showNotification('Failed to add item', 'error');
    }
  };

  const handleCheckout = async () => {
    try {
      if (!cart.items || cart.items.length === 0) {
        showNotification('Cart is empty!', 'warning');
        return;
      }
      await orderService.createOrder();
      showNotification('Order placed successfully! 🎉', 'success');
      setShowCart(false);
      loadOrders();
    } catch (err) {
      showNotification('Failed to create order', 'error');
    }
  };

  const loadOrders = async () => {
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      showNotification('Failed to fetch orders', 'error');
    }
  };

  const handleViewOrders = async () => {
    if (!showOrders) {
      await loadOrders();
    }
    setShowOrders(!showOrders);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Header
        cartCount={cart.items?.length || 0}
        onCartClick={() => setShowCart(!showCart)}
        onOrdersClick={handleViewOrders}
        onLogout={handleLogout}
      />

      {notification && (
        <div className="max-w-7xl mx-auto mt-4 px-6">
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={hideNotification}
          />
        </div>
      )}

      {showCart && (
        <CartModal
          cart={cart}
          onCheckout={handleCheckout}
          onClose={() => setShowCart(false)}
        />
      )}

      {showOrders && (
        <OrderHistory
          orders={orders}
          onClose={() => setShowOrders(false)}
        />
      )}

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-white mb-10">Featured Products</h2>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <ProductCard
                key={item._id}
                item={item}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};