
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.tsx';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const { login, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && (isRegister ? name : true)) {
      login(email, name || 'Demo User');
      const origin = (location.state as any)?.from?.pathname || '/';
      navigate(origin);
    }
  };

  const fillDemo = () => {
    setEmail('demo@mns.shop');
    setName('Demo User');
    if (isRegister) setIsRegister(false);
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-gray-50 py-16">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-2xl border border-gray-100">
          <div className="text-center mb-10">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-100">
              <span className="text-white font-bold text-3xl">M</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{isRegister ? 'Join MNS' : 'Welcome Back'}</h2>
            <p className="text-gray-500 mt-2 font-medium">{isRegister ? 'Create an account to start' : 'Sign in to access the shop'}</p>
          </div>

          <div className="bg-indigo-600 text-white rounded-2xl p-5 mb-8 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black uppercase tracking-widest opacity-80">Demo Access</span>
              <button 
                onClick={fillDemo}
                className="text-xs font-bold bg-white text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-all active:scale-95"
              >
                Auto-fill
              </button>
            </div>
            <p className="text-sm font-bold">Email: <span className="font-mono text-indigo-100">demo@mns.shop</span></p>
            <p className="text-sm font-bold">Pass: <span className="font-mono text-indigo-100">123456</span></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium" 
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium" 
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium" 
                placeholder="••••••••"
                defaultValue="123456"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl active:scale-[0.98] mt-4"
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 text-center border-t border-gray-100 pt-8">
            <button 
              onClick={() => setIsRegister(!isRegister)}
              className="text-gray-900 font-bold hover:text-indigo-600 transition-colors"
            >
              {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
