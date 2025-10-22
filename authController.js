const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

exports.signup = async (req,res)=>{
  try{
    const { name, email, password, gender, dob, bio } = req.body;
    if(!email || !password) return res.status(400).json({message:'Email and password required'});
    let user = await User.findOne({email});
    if(user) return res.status(400).json({message:'Email exists'});
    const hashed = await bcrypt.hash(password, 10);
    const u = new User({name,email,password:hashed,gender,dob:dob?new Date(dob):null,bio});
    if(req.file){
      const target = path.join(__dirname,'..','uploads', req.file.filename + path.extname(req.file.originalname));
      fs.renameSync(req.file.path, target);
      u.avatar = '/uploads/' + path.basename(target);
    }
    await u.save();
    const token = jwt.sign({id:u._id}, process.env.JWT_SECRET||'secret', {expiresIn:'30d'});
    res.json({token});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
};

exports.login = async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email||!password) return res.status(400).json({message:'Email and password required'});
    const u = await User.findOne({email});
    if(!u) return res.status(400).json({message:'Invalid credentials'});
    const ok = await bcrypt.compare(password, u.password);
    if(!ok) return res.status(400).json({message:'Invalid credentials'});
    const token = jwt.sign({id:u._id}, process.env.JWT_SECRET||'secret', {expiresIn:'30d'});
    res.json({token});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
};
