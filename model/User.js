import {Schema, model} from "mongoose";
import mongoose from "mongoose";

const User = new Schema({
    username:{type:String, unique:true, require:true},
    password:{type:String, require:true},
    role: { type: String, default: "USER" } 
})

export default mongoose.model("User", User)