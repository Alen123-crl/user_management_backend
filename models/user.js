const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true // removes leading/trailing spaces
  },
  age: {
    type: Number,
    required: true,
    min: 0 // age can't be negative
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'], // only these two values allowed
    default: 'Active' // default status for new users
  }
});

// Export the model
const User = mongoose.model('User', userSchema);
module.exports = User;