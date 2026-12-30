import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import auth from './routes/auth.js';
import crops from './routes/crops.js';
import services from './routes/services.js';
import prices from './routes/prices.js';
import chat from './routes/chat.js';
import Conversation from './models/Conversation.js';
import Message from './models/Message.js';
import { socketAuth } from './middleware/auth.js';

const app=express(), server=http.createServer(app);
const origins=(process.env.CORS_ORIGIN||'http://localhost:5173').split(',').map(x=>x.trim());
const io=new Server(server,{cors:{origin:origins}});
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin:origins}));
app.use(express.json({limit:'1mb'}));
app.use('/uploads',express.static('uploads'));
app.get('/api/health',(_req,res)=>res.json({success:true,service:'GEN BAAZAR API'}));
app.use('/api/auth',auth); app.use('/api/crops',crops); app.use('/api/services',services);
app.use('/api/prices',prices); app.use('/api/chat',chat);
app.use((err,_req,res,_next)=>{console.error(err.message);res.status(err.status||500).json({message:err.message||'Server error'});});
io.use(socketAuth);
io.on('connection',socket=>{
 socket.on('joinConversation',async({conversationId},ack=()=>{})=>{
  const c=await Conversation.findById(conversationId);
  if(!c||!c.participants.some(id=>id.toString()===socket.user.id))return ack({error:'Not allowed'});
  socket.join(conversationId);ack({ok:true});
 });
 socket.on('sendMessage',async({conversationId,body},ack=()=>{})=>{
  const c=await Conversation.findById(conversationId);
  if(!c||!c.participants.some(id=>id.toString()===socket.user.id))return ack({error:'Not allowed'});
  const text=String(body||'').trim();if(!text||text.length>2000)return ack({error:'Message must be 1–2000 characters'});
  const m=await Message.create({conversation:conversationId,sender:socket.user.id,body:text});
  io.to(conversationId).emit('newMessage',m);ack({ok:true});
 });
});
mongoose.connect(process.env.MONGODB_URI).then(()=>server.listen(process.env.PORT||5000,()=>console.log('GEN BAAZAR API running'))).catch(e=>{console.error(e.message);process.exit(1)});
