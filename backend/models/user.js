const mongooose = require('mongoose');
const userShema = new mongooose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  list: [
    {
      type: mongooose.Schema.Types.ObjectId,
      ref: 'List',
    },
  ],
});
module.exports = mongooose.model('User', userShema);
