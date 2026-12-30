import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import { Calendar, Lock, Mail, Loader2, KeyRound, ChevronDown, ChevronUp } from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  const from = location.state?.from?.pathname || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email, password });
      showToast('Login successful!', 'success');
      navigate(from, { replace: true });
    } catch (err) {
      showToast(err.message || 'Invalid email or password', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 mb-2">
            <Calendar className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">Welcome Back</h2>
          <p className="text-sm text-slate-500">Sign in to access your tickets and events</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                placeholder="name@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
          </button>
        </form>

        <div className="border-t border-slate-100 pt-4">
          <button
            onClick={() => setShowDemo(!showDemo)}
            className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors p-2 rounded-xl bg-slate-50"
          >
            <span className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-indigo-600" /> Demo Credentials Quick Fill
            </span>
            {showDemo ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showDemo && (
            <div className="mt-3 space-y-2 text-xs">
              <button
                type="button"
                onClick={() => fillDemo('admin@eventplatform.com', 'Admin@123')}
                className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
              >
                <strong className="text-indigo-700 block">Admin User:</strong>
                <span className="text-slate-500">admin@eventplatform.com / Admin@123</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('organizer@eventplatform.com', 'Org@123')}
                className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
              >
                <strong className="text-indigo-700 block">Organizer User:</strong>
                <span className="text-slate-500">organizer@eventplatform.com / Org@123</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('student@eventplatform.com', 'Student@123')}
                className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
              >
                <strong className="text-indigo-700 block">Student / Attendee:</strong>
                <span className="text-slate-500">student@eventplatform.com / Student@123</span>
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};
