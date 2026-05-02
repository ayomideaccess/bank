import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import validator from "validator";

const { isEmail } = validator; 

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
            required: [true, "Email is required"],
            unique: [true, "Email already exists"],
            lowercase: true,
            trim: true,
            validate: [isEmail, "Please enter a valid email"]

        },
        password:{
            type: String,
            required: [true, "Password is required"],
            minLength: [6, "Password must be at least 6 characters long"]
        }

    },
        {
            timestamps: true
        }
)

userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        return next();
    }
    this.password = await bcrypt.hash(this.password, 10);
    next()
});

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("User",userSchema);
export { 
    User 
};