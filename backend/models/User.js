const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  age: Number,
  graduationYear: Number,
  educationDegree: String,
  educationInstitute: String,
  currentJob: String,
  emailAdress: String,
});

const User = mongoose.model('User', userSchema);

module.exports = User;