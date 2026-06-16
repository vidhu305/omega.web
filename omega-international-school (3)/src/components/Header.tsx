import React, { useState } from 'react';
import { GraduationCap, Menu, X, LogIn, User } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAuthenticated: boolean;
  currentUser: { role: 'admin' | 'student'; name: string } | null;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  isAuthenticated,
  currentUser,
  onLogout,
  onOpenLogin,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'About Us', value: 'about' },
    { label: 'Faculty Directory', value: 'directory' },
    { label: 'Calendar & Events', value: 'calendar' },
    { label: 'Contact Us', value: 'contact' },
  ];

  const handleNavClick = (tabValue: string) => {
    setActiveTab(tabValue);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 shadow-xs backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo/Academic Crest */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex cursor-pointer items-center space-x-3 transition-opacity hover:opacity-90"
          id="school-logo-btn"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              OMEGA
            </h1>
            <p className="font-sans text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
              International School
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:space-x-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              id={`nav-${item.value}`}
              onClick={() => handleNavClick(item.value)}
              className={`font-sans text-sm font-medium transition-colors duration-200 ${
                activeTab === item.value
                  ? 'text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-8 font-semibold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Portal Button & Authentication Status */}
        <div className="hidden md:flex md:items-center md:space-x-4">
          {isAuthenticated && currentUser ? (
            <div className="flex items-center space-x-3">
              <div 
                onClick={() => handleNavClick('portal')}
                className="flex cursor-pointer items-center space-x-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
                id="header-user-badge"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] text-amber-400 font-bold uppercase">
                  {currentUser.name.charAt(0)}
                </span>
                <span>{currentUser.name} ({currentUser.role === 'admin' ? 'Admin' : 'Student'})</span>
              </div>
              <button
                id="header-logout-btn"
                onClick={onLogout}
                className="rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              id="header-login-trigger"
              onClick={onOpenLogin}
              className="flex items-center space-x-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-850"
            >
              <LogIn className="h-4 w-4 text-amber-400" />
              <span>Portal Sign-In</span>
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden">
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-100 bg-white px-4 pt-2 pb-6 md:hidden">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`mobile-nav-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`block w-full rounded-md px-3 py-2.5 text-left text-base font-medium ${
                  activeTab === item.value
                    ? 'bg-amber-50 text-slate-900 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="mt-6 border-t border-slate-100 pt-6">
            {isAuthenticated && currentUser ? (
              <div className="space-y-3">
                <div 
                  onClick={() => handleNavClick('portal')}
                  className="flex items-center space-x-3 rounded-lg bg-slate-50 p-3"
                  id="mobile-user-panel"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs text-amber-400 font-bold uppercase">
                    {currentUser.name.charAt(0)}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-950">{currentUser.name}</h4>
                    <p className="text-xs text-slate-500 capitalize">{currentUser.role} Account</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="mobile-goto-portal"
                    onClick={() => handleNavClick('portal')}
                    className="flex justify-center rounded-lg bg-orange-100 py-2.5 text-xs font-semibold text-slate-900"
                  >
                    Go to Portal
                  </button>
                  <button
                    id="mobile-logout-btn"
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex justify-center rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="mobile-login-trigger"
                onClick={() => {
                  onOpenLogin();
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center space-x-2 rounded-lg bg-slate-950 py-3 text-base font-semibold text-white shadow-xs"
              >
                <LogIn className="h-5 w-5 text-amber-400" />
                <span>Portal Sign-In</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
