import React, { useState, useEffect } from 'react';
import { PawIcon } from './CatIllustrations';

export const TaskModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = Boolean(initialData && initialData._id);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setBody(initialData.body || '');
    } else {
      setTitle('');
      setBody('');
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a task title 🐾');
      return;
    }
    if (!body.trim()) {
      setError('Please provide task details or description 🐾');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      await onSubmit({ title: title.trim(), body: body.trim() });
      onClose();
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3525]/30 backdrop-blur-xs animate-fadeIn">
      {/* Modal Card */}
      <div className="bg-[#FFFDF9] border-2 border-[#EADBCE] rounded-3xl p-6 sm:p-7 shadow-2xl w-full max-w-md relative animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F5EDE5] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <h3 className="heading-font font-extrabold text-lg text-[#543D2B]">
              {isEditMode ? 'Edit Task' : 'Add New Task'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#FAF5EE] hover:bg-[#F3ECE4] text-[#846651] font-bold text-xs flex items-center justify-center transition active:scale-95"
          >
            ✕
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-[#FFE4E8] border border-[#FFB6C1] text-xs font-bold text-[#9E3A52] flex items-center gap-2">
            <span>😿</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form Fields: Strictly title & body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#7A583E] uppercase tracking-wider mb-1.5">
              Task Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Read biology chapter 4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D2C5] rounded-2xl px-4 py-2.5 text-sm text-[#543D2B] placeholder-[#B5A496] focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] transition font-medium"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7A583E] uppercase tracking-wider mb-1.5">
              Task Details / Body <span className="text-rose-400">*</span>
            </label>
            <textarea
              rows="4"
              placeholder="Write the task details or notes here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D2C5] rounded-2xl px-4 py-2.5 text-sm text-[#543D2B] placeholder-[#B5A496] focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] transition font-medium resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-2xl text-xs font-bold text-[#846651] hover:bg-[#F5ECE2] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-[#7A583E] hover:bg-[#5E422C] text-white shadow-sm transition active:scale-95 flex items-center gap-1.5 disabled:opacity-50"
            >
              <PawIcon className="w-4 h-4" filled />
              <span>{isSubmitting ? 'Saving...' : isEditMode ? 'Update Task' : 'Save Task'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
