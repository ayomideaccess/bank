import dotenv from "dotenv";
dotenv.config({
    path: './.env'
});
import express from "express";
import connectDb from "../src/config/db.js";

const app = express();
app.use(express.json());


const startServer = async ()=>{
    try {
        await connectDb();
        app.on("error",(error)=>{
            console.log("Error!");
            throw error;
        });

        app.listen(process.env.PORT || 3000,()=>{
    console.log("Running!!!");
})
    } catch (error) {
        console.error("Failed!",error);
        
    }
}
startServer();

import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
// import questionRouter from "./routes/question.route.js";
app.use('/users', userRouter);
app.use('/posts', postRouter)
