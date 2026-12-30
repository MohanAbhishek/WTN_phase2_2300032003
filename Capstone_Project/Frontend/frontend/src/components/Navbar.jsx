import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { NotificationBell } from './NotificationBell';
import { Calendar, Ticket, LayoutDashboard, QrCode, BarChart3, Shield, LogOut, User as UserIcon } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, user, logout, isStudent, isOrganizer, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-extrabold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              EventPass
            </span>
            <span className="block text-[10px] font-medium text-slate-400 tracking-wider uppercase">
              Ticketing & Check-In
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              isActive('/') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
            }`}
          >
            Explore Events
          </Link>

          {isAuthenticated && isStudent && (
            <Link
              to="/my-tickets"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/my-tickets') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <Ticket className="w-4 h-4" /> My Tickets
            </Link>
          )}

          {isAuthenticated && (isOrganizer || isAdmin) && (
            <>
              <Link
                to="/organizer"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive('/organizer') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" /> Organizer Dashboard
              </Link>
              <Link
                to="/checkin"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive('/checkin') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                <QrCode className="w-4 h-4" /> QR Check-In
              </Link>
              <Link
                to="/reports"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive('/reports') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                <BarChart3 className="w-4 h-4" /> Reports
              </Link>
            </>
          )}

          {isAuthenticated && isAdmin && (
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/admin') ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <Shield className="w-4 h-4" /> Admin Console
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs">
                  {user?.fullName ? user.fullName.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
                </div>
                <div className="text-left">
                  <span className="block text-xs font-bold text-slate-800 leading-none">{user?.fullName}</span>
                  <span className="inline-block mt-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 uppercase">
                    {user?.role?.replace('ROLE_', '')}
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
