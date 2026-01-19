
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Orders: React.FC = () => {
  const { orders, user } = useApp();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Please login to view orders</h2>
        <Link to="/login" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors">
          Login
        </Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">No orders yet</h2>
        <p className="text-gray-500 mb-8">Items you purchase will appear here.</p>
        <Link to="/" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors">
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Orders</h1>
      <div className="space-y-8">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="bg-gray-50 p-6 flex flex-wrap justify-between items-center gap-4">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase">Order ID</p>
                  <p className="font-mono text-sm font-bold text-indigo-600">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase">Date Placed</p>
                  <p className="text-sm font-semibold">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase">Total Amount</p>
                  <p className="text-sm font-extrabold text-gray-900">${order.total.toFixed(2)}</p>
                </div>
              </div>
              <div className="px-4 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">
                {order.status}
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-4 overflow-x-auto pb-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex-shrink-0 flex items-center space-x-4 border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div>
                      <p className="text-sm font-bold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
