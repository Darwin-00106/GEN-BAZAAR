import mongoose from 'mongoose';
export default mongoose.model('Conversation',new mongoose.Schema({participants:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],crop:{type:mongoose.Schema.Types.ObjectId,ref:'Crop'}},{timestamps:true}));
