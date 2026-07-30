import express from "express";
import { registerUser, loginUser, getProfile, logoutUser } from "../controllers/user.controller.js";
import { authUser } from "../middlewares/auth.middleware.js";
import validate from "../utils/validate.js";
import { registerUserSchema, loginUserSchema } from "../utils/validationSchemas.js";

const router = express.Router();

router.post("/register", validate(registerUserSchema), registerUser);
router.post("/login", validate(loginUserSchema), loginUser);
router.get("/profile", authUser, getProfile);
router.get("/logout", authUser, logoutUser);

export default router;
