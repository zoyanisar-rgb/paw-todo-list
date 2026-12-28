const mongooose = require('mongoose');
const listShema = new mongooose.Schema({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  user: {
    type: mongooose.Schema.Types.ObjectId,
    ref: 'User',
  },
});
module.exports = mongooose.model('List', listShema);
