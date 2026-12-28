import React from 'react';
import { SittingCat } from './CatIllustrations';

export const HeaderBanner = ({ totalTasks, completedTasks, username }) => {
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="bg-gradient-to-r from-[#FFF0F3] via-[#FAF3F0] to-[#F1EFFB] border border-[#F3DFE5] rounded-3xl p-5 sm:p-6 shadow-sm relative overflow-hidden flex items-center justify-between">
      <div className="relative z-10 max-w-[65%] sm:max-w-[70%]">
        <span className="inline-flex items-center gap-1 bg-white/90 text-[#9E3A52] text-xs font-bold px-2.5 py-1 rounded-full mb-2.5 shadow-xs border border-[#FFE4E8]">
          <span>✨</span> Daily Goals
        </span>

        <h2 className="heading-font font-extrabold text-xl sm:text-2xl text-[#543D2B] leading-snug">
          {username ? `Welcome back, ${username}! 🐾` : "Keep it up, you're doing great! 🐾"}
        </h2>

        <p className="text-xs sm:text-sm text-[#846651] mt-1 font-medium">
          {totalTasks === 0 ? (
            "You have no tasks right now. Time to relax or add a new goal!"
          ) : percentage === 100 ? (
            "Amazing job! You finished every single task today! 🎉"
          ) : (
            <>
              You have completed <strong className="text-[#9E3A52]">{completedTasks} of {totalTasks}</strong> tasks ({percentage}%).
            </>
          )}
        </p>

        {/* Progress Bar with Pastel Gradient */}
        {totalTasks > 0 && (
          <div className="w-full bg-white/80 h-3 rounded-full mt-3.5 p-0.5 border border-[#EADBCE] overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-[#FFB6C1] to-[#C4B5FD] h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        )}
      </div>

      {/* Sitting Cat Companion Illustration */}
      <div className="relative flex-shrink-0 flex items-end justify-center">
        <SittingCat className="w-24 h-24 sm:w-28 sm:h-28" />
      </div>
    </div>
  );
};
