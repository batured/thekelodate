const Match = require('../models/Match');
const User = require('../models/User');

exports.listMatches = async (req,res)=>{
  const matches = await Match.find({users:req.userId}).populate('users','name avatar bio');
  res.json({matches, meId: req.userId});
};
