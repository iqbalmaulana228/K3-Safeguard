import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Layout({ role, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  let menuItems = [];
  let roleName = '';

  if (role === 'employee') {
    roleName = 'Employee';
    menuItems = [
      { path: '/employee', icon: 'dashboard', label: 'Dashboard' },
      { path: '/report', icon: 'report_problem', label: 'Safety Reports' }
    ];
  } else if (role === 'hse') {
    roleName = 'HSE Officer';
    menuItems = [
      { path: '/hse', icon: 'verified_user', label: 'Verifications' }
    ];
  } else if (role === 'researcher') {
    roleName = 'Researcher';
    menuItems = [
      { path: '/researcher', icon: 'analytics', label: 'Analytics' }
    ];
  }

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-6 h-16 w-full bg-surface-container-lowest border-b border-outline-variant z-50 fixed top-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-on-surface tracking-tight uppercase">SafeGuard K3</h1>
          <div className="h-6 w-[1px] bg-outline-variant mx-2 hidden md:block"></div>
          <span className="hidden md:inline-block font-label-md text-on-surface-variant">Role: {roleName}</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-full active:scale-95 duration-150 relative">
            <span className="material-symbols-outlined text-primary">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-full active:scale-95 duration-150">
            <span className="material-symbols-outlined text-primary">account_circle</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 pt-16 h-screen overflow-hidden">
        {/* SideNavBar */}
        <nav className="hidden lg:flex flex-col h-full py-6 bg-surface-container border-r border-outline-variant w-[280px] flex-shrink-0 z-40">
          {role === 'employee' && (
            <div className="px-6 mb-8 mt-4">
              <button onClick={() => navigate('/report')} className="w-full bg-primary text-on-primary hover:bg-surface-tint py-3 px-4 rounded-DEFAULT font-label-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-sm">
                <span className="material-symbols-outlined">add</span>
                New Safety Report
              </button>
            </div>
          )}
          <div className="flex-1 flex flex-col gap-1 px-2 mt-4">
            {menuItems.map(item => {
              const isActive = path === item.path;
              return (
                <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-DEFAULT transition-all duration-200 ${isActive ? 'bg-primary-fixed text-primary border-r-4 border-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-high'}`}>
                  <span className="material-symbols-outlined" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                  <span className="font-label-lg">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-background relative">
          <div className="p-4 md:p-8 pb-32 lg:pb-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* BottomNavBar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 pb-safe lg:hidden bg-surface-container-lowest border-t border-outline-variant h-16 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        {menuItems.map(item => {
          const isActive = path === item.path;
          return (
            <Link key={item.path} to={item.path} className={`flex flex-col items-center justify-center flex-1 h-full py-2 transition-colors active:scale-90 duration-100 ${isActive ? 'text-primary bg-primary-fixed rounded-sm' : 'text-on-surface-variant hover:text-primary'}`}>
              <span className="material-symbols-outlined mb-1" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
              <span className="font-inter text-[10px] uppercase font-bold tracking-wider">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
