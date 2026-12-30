import mongoose from 'mongoose';
export default mongoose.model('Message',new mongoose.Schema({conversation:{type:mongoose.Schema.Types.ObjectId,ref:'Conversation',required:true},sender:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},body:{type:String,required:true,maxlength:2000}},{timestamps:true}));
