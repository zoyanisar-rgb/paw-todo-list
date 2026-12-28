import React from 'react';
import { SleepingCat, PawIcon } from './CatIllustrations';

export const EmptyState = ({ onAddTask }) => {
  return (
    <div className="py-12 px-4 flex flex-col items-center justify-center text-center bg-white/60 border border-[#EADBCE] rounded-3xl shadow-xs">
      {/* Sleeping Cat with Zzz bubbles */}
      <div className="mb-4">
        <SleepingCat className="w-36 h-36" />
      </div>

      <h3 className="heading-font font-extrabold text-2xl text-[#543D2B] mb-1">
        Nothing here yet 💤
      </h3>

      <p className="text-sm text-[#846651] max-w-xs font-medium mb-6">
        Your little cat is waiting for some tasks!
      </p>

      <button
        type="button"
        onClick={onAddTask}
        className="bg-[#FFE4E8] hover:bg-[#FFD4DC] text-[#9E3A52] border border-[#FFB6C1] font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-xs transition active:scale-95 flex items-center gap-2"
      >
        <PawIcon className="w-4 h-4" filled />
        <span>Add Your First Task</span>
      </button>
    </div>
  );
};
