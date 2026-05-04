import mongoose, { Schema } from "mongoose";
import { User } from "./user.model.js";

const postSchema = new Schema({
    courseCode:{
        type: String,
        required: true,
        unique: false,
        trim: true
    },
    topic:{
        type: String,
        required: true,
        trim: true
    },
    question:{
        type: String,
        required: false
    },
    imageLink:{
        type: String,
        required: false
    }
    // userId:{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref:"User"
    // }
},
{
        timestamps: true
    });

export const Post = mongoose.model("Posts", postSchema);