import React from 'react';
import { CelebrationCat, PawIcon } from './CatIllustrations';

export const CelebrationState = ({ onAddTask }) => {
  return (
    <div className="py-10 px-4 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFFDF9] to-[#FBF7F2] border border-[#EADBCE] rounded-3xl shadow-xs">
      {/* Happy Cat with Sparkles */}
      <div className="mb-3">
        <CelebrationCat className="w-36 h-36" />
      </div>

      <h3 className="heading-font font-extrabold text-2xl text-[#543D2B] mb-1">
        All done! You're pawsome! 🐱✨
      </h3>

      <p className="text-sm text-[#846651] max-w-sm font-medium mb-6">
        Every single task is completed! Time for a warm cozy nap and delicious treats.
      </p>

      <button
        type="button"
        onClick={onAddTask}
        className="bg-[#E8E5F8] hover:bg-[#DED9F5] text-[#58488A] border border-[#D5CFF2] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-2xl shadow-xs transition active:scale-95 flex items-center gap-2"
      >
        <PawIcon className="w-4 h-4" filled />
        <span>Add Another Quest</span>
      </button>
    </div>
  );
};
