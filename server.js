const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const socketio = require('socket.io');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const dbConnect = require('./config/db');
dbConnect();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const matchRoutes = require('./routes/matches');
const messageRoutes = require('./routes/messages');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/frontend', express.static(path.join(__dirname, '..', 'frontend')));
app.use('/assets', express.static(path.join(__dirname, '..', 'frontend', 'assets')));

// API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/messages', messageRoutes);

// Serve index
app.get('/', (req,res)=> res.sendFile(path.join(__dirname,'..','frontend','index.html')));

// Socket.io for realtime chat
io.on('connection', socket=>{
  console.log('socket connected', socket.id);
  socket.on('join', ({matchId})=>{
    socket.join(matchId);
  });
  socket.on('message', async ({matchId, text})=>{
    // Emit to room
    io.to(matchId).emit('newMessage', {matchId, text});
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log('Server running on port', PORT));
