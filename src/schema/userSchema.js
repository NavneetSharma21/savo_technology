import mongoose, { Schema } from "mongoose";
import { tableConstants } from "../constants/tableContants.js";

const schema = new Schema({
    fullName : { 
        type : String,
        required : true
    },
    email : { 
        type : String,
        index : true,
        required : true
    },
    password : { 
        type : String,
        required : true
    },
}, {
    timestamps :true
});

const userSchema = mongoose.model(tableConstants.USER, schema);
export default userSchema;