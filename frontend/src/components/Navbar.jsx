import React from 'react';
import { PawIcon } from './CatIllustrations';

export const Navbar = ({
  totalTasks,
  completedTasks,
  currentUser,
  onOpenLogin,
  onLogout,
}) => {
  return (
    <header className="px-5 sm:px-8 py-4 bg-white/80 backdrop-blur border-b border-[#F0E6DD] flex items-center justify-between sticky top-0 z-20">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-[#FFE4E8] text-[#9E3A52] flex items-center justify-center shadow-inner">
          <PawIcon className="w-6 h-6" filled />
        </div>
        <div>
          <h1 className="heading-font font-extrabold text-xl text-[#543D2B] tracking-tight leading-none">
            PawDo
          </h1>
          <span className="text-xs text-[#9B7D68] font-semibold tracking-wide">
            Cozy Cat To-Do
          </span>
        </div>
      </div>

      {/* Right Side: Task Counter + Login / Profile */}
      <div className="flex items-center gap-3">
        {totalTasks > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 bg-[#FAF4EE] border border-[#EADBCE] px-3 py-1 rounded-full text-xs font-bold text-[#7A583E]">
            <span>🐾</span>
            <span>
              {completedTasks}/{totalTasks} Done
            </span>
          </div>
        )}

        {/* If user is logged in, show their username & Logout button */}
        {currentUser ? (
          <div className="flex items-center gap-2">
            <span className="bg-[#E8E5F8] text-[#58488A] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-[#D5CFF2] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              @{currentUser.username} 🐱
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-medium text-[#9B7D68] hover:text-[#543D2B] px-2 py-1 rounded-lg hover:bg-[#F5ECE2] transition"
            >
              Log out
            </button>
          </div>
        ) : (
          /* If NOT logged in, show the Login button! */
          <button
            type="button"
            onClick={onOpenLogin}
            className="bg-[#7A583E] hover:bg-[#5E422C] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xs hover:shadow transition active:scale-95 flex items-center gap-1.5"
          >
            <span>🐾</span>
            <span>Log In</span>
          </button>
        )}
      </div>
    </header>
  );
};
