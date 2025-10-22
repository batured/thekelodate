const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const MessageSchema = new Schema({
  match:{type:Schema.Types.ObjectId, ref:'Match'},
  from:{type:Schema.Types.ObjectId, ref:'User'},
  text:String,
  createdAt:{type:Date,default:Date.now}
});
module.exports = mongoose.model('Message', MessageSchema);
