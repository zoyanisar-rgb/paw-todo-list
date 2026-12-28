/**
 * Task Service (Local / Mock Storage Layer)
 * 
 * NOTE FOR LATER BACKEND INTEGRATION:
 * When you are ready to connect your backend, you can replace these
 * local storage calls with fetch() or axios requests to your API:
 * 
 * - getTasks:    GET    /api/v2/getTasks/:userId (or your custom route)
 * - addTask:     POST   /api/v2/addTask      { title, body, email }
 * - updateTask:  PUT    /api/v2/updateTask/:id { title, body, email }
 * - deleteTask:  DELETE /api/v2/deleteTask/:id { email }
 */

const STORAGE_KEY = 'pawdo_tasks_v1';

const INITIAL_TASKS = [
  {
    _id: 'task-1',
    title: 'Review Chapter 4 Biology notes',
    body: 'Summarize chloroplast ultrastructure and plant photosynthesis stages.',
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'task-2',
    title: 'Solve 20 Physics practice questions',
    body: 'Focus on electric potential and capacitance formulas.',
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'task-3',
    title: 'Buy fresh cat snacks & milk',
    body: 'Pick up salmon treats and lactose-free milk from the pet corner.',
    isCompleted: true,
    createdAt: new Date().toISOString(),
  },
];

export const taskService = {
  // Retrieve all tasks
  getTasks: async () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
      return INITIAL_TASKS;
    } catch (err) {
      console.error('Failed to load tasks from localStorage', err);
      return INITIAL_TASKS;
    }
  },

  // Add a new task (matches backend schema: title & body)
  addTask: async ({ title, body }) => {
    const tasks = await taskService.getTasks();
    const newTask = {
      _id: 'task-' + Date.now(),
      title: title.trim(),
      body: body.trim(),
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [newTask, ...tasks];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newTask;
  },

  // Update existing task (matches backend schema: title & body)
  updateTask: async (id, { title, body }) => {
    const tasks = await taskService.getTasks();
    const updated = tasks.map((task) =>
      task._id === id
        ? { ...task, title: title.trim(), body: body.trim() }
        : task
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated.find((t) => t._id === id);
  },

  // Toggle completion status (visual state tracked locally)
  toggleComplete: async (id) => {
    const tasks = await taskService.getTasks();
    const updated = tasks.map((task) =>
      task._id === id ? { ...task, isCompleted: !task.isCompleted } : task
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated.find((t) => t._id === id);
  },

  // Delete a task by ID
  deleteTask: async (id) => {
    const tasks = await taskService.getTasks();
    const updated = tasks.filter((task) => task._id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return { success: true, message: 'Task deleted successfully' };
  },
};
