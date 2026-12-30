import jwt from 'jsonwebtoken';
export function protect(req,res,next){const h=req.headers.authorization||'';try{if(!h.startsWith('Bearer '))throw Error();req.user=jwt.verify(h.slice(7),process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Please sign in again'})}}
export function roles(...allowed){return(req,res,next)=>allowed.includes(req.user.role)?next():res.status(403).json({message:'Not permitted'})}
export function socketAuth(socket,next){try{socket.user=jwt.verify(socket.handshake.auth?.token,process.env.JWT_SECRET);next()}catch{next(new Error('Authentication required'))}}
