const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const UserSchema = new Schema({
  name:String,
  email:{type:String, unique:true, required:true},
  password:String,
  gender:String,
  dob:Date,
  bio:String,
  avatar:String,
  likes:[{type:Schema.Types.ObjectId, ref:'User'}],
  dislikes:[{type:Schema.Types.ObjectId, ref:'User'}],
  verified:{type:Boolean,default:false},
  createdAt:{type:Date,default:Date.now}
});
module.exports = mongoose.model('User', UserSchema);
