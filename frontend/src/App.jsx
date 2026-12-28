import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeaderBanner } from './components/HeaderBanner';
import { TaskCard } from './components/TaskCard';
import { TaskModal } from './components/TaskModal';
import { AuthModal } from './components/AuthModal';
import { EmptyState } from './components/EmptyState';
import { CelebrationState } from './components/CelebrationState';
import { PawIcon } from './components/CatIllustrations';
import { taskService } from './services/taskService';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [toastMessage, setToastMessage] = useState('');

  // User state (stored locally so you don't have to re-login on refresh)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pawdo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Failed to load tasks', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Auth Handlers
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('pawdo_user', JSON.stringify(user));
    showToast(`Welcome back, ${user.username}! 🐾`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('pawdo_user');
    showToast('Logged out 💤');
  };

  // Task actions
  const handleOpenAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleFormSubmit = async ({ title, body }) => {
    if (editingTask) {
      await taskService.updateTask(editingTask._id, { title, body });
      showToast('Task updated successfully! ✨');
    } else {
      await taskService.addTask({ title, body });
      showToast('New task added! 🐾');
    }
    await loadTasks();
  };

  const handleToggleComplete = async (id) => {
    await taskService.toggleComplete(id);
    await loadTasks();
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task? 🐾')) {
      await taskService.deleteTask(id);
      showToast('Task deleted 🗑️');
      await loadTasks();
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.isCompleted).length;
  const allTasksCompleted = totalTasks > 0 && completedTasks === totalTasks;

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.isCompleted;
    if (filter === 'completed') return t.isCompleted;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col items-center">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 z-50 bg-[#543D2B] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 animate-bounceGently">
          <span>🐾</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="w-full max-w-2xl min-h-screen bg-[#FFFDF9] border-x border-[#EADBCE] shadow-sm flex flex-col">
        {/* Navigation with Login Button */}
        <Navbar
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          currentUser={currentUser}
          onOpenLogin={() => setAuthModalOpen(true)}
          onLogout={handleLogout}
        />

        {/* Dashboard Content */}
        <main className="flex-1 p-4 sm:p-7 space-y-6">
          {/* Header Banner with Sitting Cat & Progress */}
          <HeaderBanner
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            username={currentUser ? currentUser.username : null}
          />

          {/* Controls Bar: Title, Filter Tabs, Add Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <h3 className="heading-font font-extrabold text-xl text-[#543D2B]">
                Today's Quests
              </h3>
              <span className="bg-[#FFE4E8] text-[#9E3A52] text-xs font-bold px-2.5 py-0.5 rounded-full">
                {totalTasks} {totalTasks === 1 ? 'task' : 'tasks'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Filter Tabs */}
              {totalTasks > 0 && (
                <div className="flex bg-[#F5ECE2] p-1 rounded-xl text-xs font-bold text-[#7A583E]">
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      filter === 'all'
                        ? 'bg-white text-[#543D2B] shadow-xs'
                        : 'hover:text-[#543D2B]'
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('active')}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      filter === 'active'
                        ? 'bg-white text-[#543D2B] shadow-xs'
                        : 'hover:text-[#543D2B]'
                    }`}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('completed')}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      filter === 'completed'
                        ? 'bg-white text-[#543D2B] shadow-xs'
                        : 'hover:text-[#543D2B]'
                    }`}
                  >
                    Done
                  </button>
                </div>
              )}

              {/* Add Task Button */}
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="bg-[#7A583E] hover:bg-[#5E422C] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl shadow-xs hover:shadow transition active:scale-95 flex items-center gap-1.5"
              >
                <span>+</span> Add Task 🐾
              </button>
            </div>
          </div>

          {/* Main List Area */}
          {loading ? (
            <div className="py-16 text-center text-sm font-bold text-[#846651] flex flex-col items-center gap-2">
              <PawIcon className="w-8 h-8 text-[#FFB6C1] animate-bounce" filled />
              <span>Loading cozy tasks...</span>
            </div>
          ) : totalTasks === 0 ? (
            /* Empty State: Sleeping Cat */
            <EmptyState onAddTask={handleOpenAddModal} />
          ) : allTasksCompleted && filter !== 'active' ? (
            /* Celebration State: All Done! */
            <div className="space-y-5">
              <CelebrationState onAddTask={handleOpenAddModal} />

              {/* Completed Tasks List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-[#9B7D68] uppercase tracking-wider pl-1">
                  Completed Tasks ({completedTasks})
                </h4>
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleOpenEditModal}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Task List */
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <div className="py-8 text-center text-xs font-semibold text-[#9B7D68] bg-[#FAF6F0] rounded-2xl border border-[#EADBCE]">
                  No tasks matching the "{filter}" filter.
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleOpenEditModal}
                    onDelete={handleDeleteTask}
                  />
                ))
              )}
            </div>
          )}

          {/* Footer Decoration */}
          <footer className="pt-8 pb-4 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A68874] bg-[#FAF5EE] px-4 py-2 rounded-full border border-[#EADBCE]">
              <span className="text-sm">🐾</span>
              <span>PawDo • Cute cozy task manager</span>
              <span className="text-sm">🐱</span>
            </div>
          </footer>
        </main>
      </div>

      {/* Add / Edit Task Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
      />

      {/* Sign In / Sign Up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
