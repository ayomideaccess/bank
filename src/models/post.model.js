import mongoose, { Schema } from "mongoose";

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
    image:{
        type: String,
        required: false
    }
    // userId:{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref:"User",
    //     required: true
    // }
},
{
        timestamps: true
    });

export const Post = mongoose.model("Posts", postSchema);