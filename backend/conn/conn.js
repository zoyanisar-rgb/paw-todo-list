const mongoose = require('mongoose');

const conn = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://zoyanisarr9_db_user:pAuePZZrdBDYqbr9@cluster0.igoceax.mongodb.net/yeaproject?retryWrites=true&w=majority',
    );
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  }
};

conn();
