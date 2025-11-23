import React from 'react';
import { AuthProvider, useAuthContext } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { ShoppingScreen } from './components/shopping/ShoppingScreen';

function AppContent() {
  const { user } = useAuthContext();

  return user ? <ShoppingScreen /> : <AuthScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
