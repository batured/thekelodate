const User = require('../models/User');
const Match = require('../models/Match');
const fs = require('fs');
const path = require('path');

exports.getMe = async (req,res)=>{
  const user = await User.findById(req.userId).select('-password');
  if(!user) return res.status(401).json({message:'Unauthenticated'});
  res.json({user});
};

exports.updateMe = async (req,res)=>{
  const { name, bio } = req.body;
  const user = await User.findById(req.userId);
  if(!user) return res.status(401).json({message:'Unauthenticated'});
  user.name = name || user.name;
  user.bio = bio || user.bio;
  if(req.file){
    const target = path.join(__dirname,'..','uploads', req.file.filename + path.extname(req.file.originalname));
    fs.renameSync(req.file.path, target);
    user.avatar = '/uploads/' + path.basename(target);
  }
  await user.save();
  res.json({user});
};

exports.discover = async (req,res)=>{
  // simple discover: other users excluding self and those liked/disliked
  const me = await User.findById(req.userId);
  const excluded = [me._id, ...me.likes || [], ...me.dislikes || []];
  const users = await User.find({_id:{$nin:excluded}}).select('-password').limit(20);
  res.json({users});
};

exports.likeUser = async (req,res)=>{
  const targetId = req.params.id;
  const me = await User.findById(req.userId);
  if(!me) return res.status(401).json({message:'Unauthenticated'});
  if(me.likes.includes(targetId)) return res.json({message:'Already liked'});
  me.likes.push(targetId);
  await me.save();
  // check if mutual
  const target = await User.findById(targetId);
  if(target.likes && target.likes.includes(me._id)){
    // create match if not exists
    let existing = await Match.findOne({users:{$all:[me._id,targetId]}});
    if(!existing){
      const m = new Match({users:[me._id,targetId]});
      await m.save();
    }
  }
  res.json({message:'Liked'});
};

exports.dislikeUser = async (req,res)=>{
  const targetId = req.params.id;
  const me = await User.findById(req.userId);
  if(!me) return res.status(401).json({message:'Unauthenticated'});
  if(me.dislikes.includes(targetId)) return res.json({message:'Already disliked'});
  me.dislikes.push(targetId);
  await me.save();
  res.json({message:'Disliked'});
};
