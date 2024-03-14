const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  uuid: String,
  participation: Boolean,
  age: Number,
  gender: String,
  country: String,
  english: String,
  firstPage:String,
  secondPage:String,
  thirdPage:String,
  fourthPage:String
});

const Participant = mongoose.model('Participant', participantSchema);

module.exports = Participant;