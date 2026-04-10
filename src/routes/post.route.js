import { Router } from "express";
import { createPost,getPost,searchPosts,updatePost,deletePost } from "../controller/post.controller.js";

const router = Router();

router.post('/create', createPost);
router.get('/get', getPost);
router.get('get/:id', searchPosts);
router.patch('/update', updatePost);
router.delete('/delete', deletePost);

export default router;