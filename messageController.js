const Message = require('../models/Message');
const Match = require('../models/Match');

exports.getMessages = async (req,res)=>{
  const matchId = req.params.matchId;
  const msgs = await Message.find({match:matchId}).populate('from','name');
  // mark fromSelf
  const meId = req.userId.toString();
  const out = msgs.map(m=>({_id:m._id, text:m.text, from:m.from, fromSelf: m.from._id.toString()===meId, createdAt:m.createdAt}));
  res.json({messages:out, meId});
};

exports.postMessage = async (req,res)=>{
  const matchId = req.params.matchId;
  const { text } = req.body;
  const m = new Message({match:matchId, from:req.userId, text});
  await m.save();
  res.json({message:'ok'});
};
