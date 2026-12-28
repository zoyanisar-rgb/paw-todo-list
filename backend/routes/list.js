const router = require('express').Router();
const User = require('../models/user');
const List = require('../models/list');

// Add Task
router.post('/addTask', async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const list = new List({ title, body, user: existingUser._id });
    await list.save();

    if (!Array.isArray(existingUser.list)) {
      existingUser.list = [];
    }
    existingUser.list.push(list._id);
    await existingUser.save();

    return res.status(200).json({ list, message: 'Task added successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Update Task
router.put('/updateTask/:id', async (req, res) => {
  try {
    const { title, body, email } = req.body;

    // Optional: verify user exists if email is provided
    if (email) {
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        return res.status(404).json({ message: 'User not found' });
      }
    }

    const list = await List.findByIdAndUpdate(
      req.params.id,
      { title, body },
      { new: true }, // returns the updated document
    );

    if (!list) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.status(200).json({ list, message: 'Task updated successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Delete Task
router.delete('/deleteTask/:id', async (req, res) => {
  try {
    const { email } = req.body;

    // 1. If email is provided, pull task reference from user's list array
    if (email) {
      const existingUser = await User.findOneAndUpdate(
        { email },
        { $pull: { list: req.params.id } },
      );
      if (!existingUser) {
        return res.status(404).json({ message: 'User not found' });
      }
    }

    // 2. Delete task document from List collection
    const deletedTask = await List.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // If email wasn't passed in body, also ensure it's removed from the user document
    if (!email && deletedTask.user) {
      await User.findByIdAndUpdate(deletedTask.user, {
        $pull: { list: deletedTask._id },
      });
    }

    return res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;
