// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },  // name field
  email: { type: String, required: true, unique: true },  // email field should be unique
  password: { type: String, required: true },  // password field
  role: { type: String, enum: ['admin', 'user', 'organizer'], default: 'user' }  // role field
});

module.exports = mongoose.model('User', userSchema);
