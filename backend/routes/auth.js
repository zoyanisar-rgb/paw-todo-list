const router = require('express').Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');

// Sign upI
router.post('/register', async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password);
    const user = new User({ email, username, password: hashedPassword });

    await user.save().then(() => {
      res
        .status(200)
        .json({ user: user, message: 'User registered successfully' });
    });
  } catch (error) {
    // Send the actual error message back instead of a hardcoded string
    res.status(400).json('user already exists');
  }
});

// Login
router.post('/signin', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: 'Please Sign Up first' });
    }

    const isPasswordValid = bcrypt.compareSync(
      req.body.password,
      user.password,
    );
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const { password, ...others } = user._doc;
    return res.status(200).json({ others });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});
module.exports = router;
