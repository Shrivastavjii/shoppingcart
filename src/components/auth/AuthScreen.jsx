import React, { useState } from 'react';
import { ShoppingCart, AlertCircle } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';
import { Button } from '../common/Button';

export const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: 'demo',
    email: 'demo@example.com',
    password: 'demo123',
  });
  const [error, setError] = useState('');
  const { login, signup, loading } = useAuthContext();

  const handleSubmit = async () => {
    setError('');
    try {
      if (isLogin) {
        await login(formData.username, formData.password);
      } else {
        await signup(formData.username, formData.email, formData.password);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-full">
              <ShoppingCart size={40} className="text-white" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-center text-gray-900 mb-2">ShopHub</h1>
          <p className="text-center text-gray-600 mb-8">
            {isLogin ? 'Welcome back!' : 'Join us today!'}
          </p>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition"
                placeholder="Enter username"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition"
                  placeholder="Enter email"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition"
                placeholder="Enter password"
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700">
                <AlertCircle size={20} />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full"
              loading={loading}
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
            </Button>
          </div>

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="w-full mt-6 text-center text-purple-600 font-semibold hover:text-purple-700 transition"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>

          <p className="text-center text-gray-600 text-sm mt-6">Demo: demo / demo123</p>
        </div>
      </div>
    </div>
  );
};