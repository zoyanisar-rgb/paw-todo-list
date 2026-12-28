import React from 'react';
import { PawIcon } from './CatIllustrations';

export const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const isCompleted = Boolean(task.isCompleted);

  return (
    <div
      className={`border rounded-3xl p-4 sm:p-5 transition-all duration-200 group flex items-start justify-between gap-3.5 relative overflow-hidden ${
        isCompleted
          ? 'bg-[#F8F5F2] border-[#EBDCD0] opacity-80'
          : 'bg-white border-[#EADBCE] shadow-sm hover:shadow-md hover:-translate-y-0.5'
      }`}
    >
      {/* Left side: Paw Checkbox & Task details */}
      <div className="flex items-start gap-3.5 flex-1 min-w-0">
        {/* Interactive Paw Checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(task._id)}
          title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 active:scale-90 ${
            isCompleted
              ? 'bg-[#FFE4E8] border-[#FFB6C1] text-[#9E3A52] shadow-inner'
              : 'border-[#D8C7B8] hover:border-[#FFB6C1] text-transparent hover:text-[#FFB6C1] bg-[#FFFDFB]'
          }`}
        >
          <PawIcon className="w-5 h-5" filled={isCompleted} />
        </button>

        {/* Task Content (Only existing API fields: title & body) */}
        <div className="flex-1 min-w-0">
          <h4
            className={`font-bold text-base leading-snug break-words transition-all ${
              isCompleted ? 'text-[#8C7565] line-through' : 'text-[#543D2B]'
            }`}
          >
            {task.title}
          </h4>

          {task.body && (
            <p
              className={`text-xs sm:text-sm mt-1 leading-relaxed break-words font-medium whitespace-pre-line ${
                isCompleted ? 'text-[#AFA196] line-through' : 'text-[#846651]'
              }`}
            >
              {task.body}
            </p>
          )}
        </div>
      </div>

      {/* Right side: Actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => onEdit(task)}
          title="Edit Task"
          className="w-8 h-8 rounded-xl bg-[#FAF5EE] hover:bg-[#FFE4E8] text-[#846651] hover:text-[#9E3A52] flex items-center justify-center text-xs transition active:scale-95"
        >
          ✏️
        </button>
        <button
          type="button"
          onClick={() => onDelete(task._id)}
          title="Delete Task"
          className="w-8 h-8 rounded-xl bg-[#FAF5EE] hover:bg-rose-100 text-[#846651] hover:text-rose-600 flex items-center justify-center text-xs transition active:scale-95"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};
