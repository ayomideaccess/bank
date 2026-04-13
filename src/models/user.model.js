import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        matricNo:{
            type: Number,
            required: true,
            unique: true,
            min: 100000,
            max: 999999,
            trim: true
        },
        username:{
            type: String,
            required: true,
            unique: true,
            minLength: 4,
            maxLength: 10,
            trim: true
        },
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true

        },
        password:{
            type: String,
            required: true
        }

    },
        {
            timestamps: true
        }
)

// userSchema.pre("save", async function(next){
//     if(!this.isModified("password")){
//         return next();
//     }
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
// });

// userSchema.methods.comparePassword = async function(password){
//     return await bcrypt.compare(password, this.password);
// };

const User = mongoose.model("User",userSchema);
export { 
    User 
};