import mongoose from "mongoose";
const orderSchema=new mongoose.Schema({userId:{type:String,default:"guest"},items:{type:Array,required:true},amount:{type:Number,required:true},address:{type:Object,required:true},paymentMethod:{type:String,enum:["cod","card","bkash","nagad"],default:"cod"},paymentLabel:{type:String,default:"Cash on Delivery"},paymentStatus:{type:String,default:"pending"},paymentReference:{type:String,default:""},status:{type:String,default:"Food Processing"},date:{type:Date,default:Date.now}});
const orderModel=mongoose.models.order||mongoose.model("order",orderSchema);
export default orderModel;
