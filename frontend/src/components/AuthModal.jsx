import React, { useState } from 'react';
import { PawIcon } from './CatIllustrations';

export const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isSignUp) {
      // Sign Up requires: email, username, password (matching backend routes/auth.js)
      if (!email.trim() || !username.trim() || !password.trim()) {
        setError('Please fill in email, username, and password 🐾');
        return;
      }
      // Set local logged-in user
      const user = { username: username.trim(), email: email.trim() };
      onLoginSuccess(user);
      onClose();
    } else {
      // Sign In requires: email, password (matching backend routes/auth.js)
      if (!email.trim() || !password.trim()) {
        setError('Please enter both email and password 🐾');
        return;
      }
      // Derive a friendly username from email if not given
      const guessedUsername = email.split('@')[0] || 'friend';
      const user = { username: guessedUsername, email: email.trim() };
      onLoginSuccess(user);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3525]/30 backdrop-blur-xs">
      <div className="bg-[#FFFDF9] border-2 border-[#EADBCE] rounded-3xl p-6 sm:p-7 shadow-2xl w-full max-w-sm relative">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-[#FAF5EE] hover:bg-[#F3ECE4] text-[#846651] font-bold text-xs flex items-center justify-center transition active:scale-95"
        >
          ✕
        </button>

        {/* Header with Cute Cat */}
        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#FFE4E8] text-[#9E3A52] mx-auto flex items-center justify-center shadow-inner mb-2">
            <PawIcon className="w-7 h-7" filled />
          </div>
          <h3 className="heading-font font-extrabold text-xl text-[#543D2B]">
            {isSignUp ? 'Join PawDo 🐱' : 'Welcome Back 🐾'}
          </h3>
          <p className="text-xs text-[#846651] font-medium mt-0.5">
            {isSignUp
              ? 'Create an account to save your tasks'
              : 'Sign in to access your cozy tasks'}
          </p>
        </div>

        {/* Toggle between Sign In & Sign Up tabs */}
        <div className="flex bg-[#F5ECE2] p-1 rounded-2xl mb-4">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setError('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
              !isSignUp ? 'bg-white text-[#543D2B] shadow-xs' : 'text-[#846651]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setError('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
              isSignUp ? 'bg-white text-[#543D2B] shadow-xs' : 'text-[#846651]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-3 p-2.5 rounded-xl bg-[#FFE4E8] border border-[#FFB6C1] text-xs font-bold text-[#9E3A52] flex items-center gap-1.5">
            <span>😿</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form Fields matching backend schema */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isSignUp && (
            <div>
              <label className="block text-[11px] font-bold text-[#7A583E] uppercase tracking-wider mb-1">
                Username <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. zoya"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E0D2C5] rounded-2xl px-3.5 py-2 text-sm text-[#543D2B] placeholder-[#B5A496] focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] transition font-medium"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-[#7A583E] uppercase tracking-wider mb-1">
              Email Address <span className="text-rose-400">*</span>
            </label>
            <input
              type="email"
              placeholder="e.g. zoya@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D2C5] rounded-2xl px-3.5 py-2 text-sm text-[#543D2B] placeholder-[#B5A496] focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] transition font-medium"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#7A583E] uppercase tracking-wider mb-1">
              Password <span className="text-rose-400">*</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D2C5] rounded-2xl px-3.5 py-2 text-sm text-[#543D2B] placeholder-[#B5A496] focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] transition font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-[#7A583E] hover:bg-[#5E422C] text-white shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5"
          >
            <PawIcon className="w-4 h-4" filled />
            <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
