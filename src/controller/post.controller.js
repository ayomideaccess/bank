import { Post } from "../models/post.model.js";

const createPost =async(req,res)=>{
    try {
        const { courseCode, topic, question,image } = req.body;
        if( !course || !topic){
            return res.status(400).json({
                message:"coursecode and topic fields are required!!"
            });
        };
        
        const newPost = await Post.create({
            courseCode:req.body.courseCode,
            topic: req.body.topic,
            question:req.body.question,
            image:req.body.image
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error", 
            error:error.message});
    }
};

const getPost=async(req,res)=>{
    try {
        const posts = await Post.find()
        return res.status(200).json(posts)
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            error:error.message});
    }
};

const searchPosts =async(req,res)=>{
    try {
        const { query } = req.params;
        const posts = await Post.find({
            $or: [
                { courseCode: query },
                { topic: {$regex: query, $options: "i"}}
            ]
        });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message});
    }
};

const updatePost=async(req,res)=>{
    try {
        const post = await Post.findById(req.params.id);
        if (!post){
            return res.status(404).json({
                message: "Post not found!"
            });
        };

        // if (post.userId.toString !== req.user.id)
        const { id } = req.params;
        const updatedPost = await Post.findByIdAndUpdate(id, 
            { $set: req.body },
            { new: true, runValidators: true}
        )
        if (!updatedPost){
            return res.status(404).json({
                message: "Posts not found!"
            });
        }

        return res.status(200).json(updatedPost);
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message});
    }
};

const deletePost=async(req,res)=>{
    try {
        const { id } = req.params;
        // if (!post){
        //     return res.status(404).json({
        //         message:"Post not found!",
        //         error:error.message
        //     });
        // };
        const deletedPost = await Post.findByIdAndDelete(id);
        if (!deletedPost){
            return res.status(404).json({
                message:"Post not found",
                error: error.message
            });
        };
        return res.status(200).json({
            message:"Post deleted successfully",
            deletedPost
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message});
    }
};

export {
    createPost,
    getPost,
    searchPosts,
    updatePost,
    deletePost
}