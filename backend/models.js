const m=require('mongoose');
const schema=(fields)=>new m.Schema(fields,{timestamps:true});
const User=m.model('User',schema({name:String,email:{type:String,unique:true},password:String,room:String,role:{type:String,default:'student'}}));
const Ticket=m.model('Ticket',schema({owner:{type:m.Schema.Types.ObjectId,ref:'User'},kind:String,category:String,title:String,description:String,priority:String,from:String,to:String,status:{type:String,default:'Pending'}}));
const Info=m.model('Info',schema({category:String,title:String,description:String}));
module.exports={User,Ticket,Info};
