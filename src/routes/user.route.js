import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controller/user.controller.js";

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout',logoutUser);

export default router;