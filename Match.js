const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const MatchSchema = new Schema({
  users:[{type:Schema.Types.ObjectId, ref:'User'}],
  createdAt:{type:Date,default:Date.now}
});
module.exports = mongoose.model('Match', MatchSchema);
