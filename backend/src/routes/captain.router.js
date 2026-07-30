import express from "express";
import {
    registerCaptain,
    loginCaptain,
    getCaptainProfile,
    logoutCaptain,
    updateCaptainStatusHandler,
    updateCaptainLocationHandler
} from "../controllers/captain.controller.js";
import { authCaptain } from "../middlewares/auth.middleware.js";
import validate from "../utils/validate.js";
import {
    registerCaptainSchema,
    loginCaptainSchema,
    updateStatusSchema,
    updateLocationSchema
} from "../utils/validationSchemas.js";

const router = express.Router();

router.post("/register", validate(registerCaptainSchema), registerCaptain);
router.post("/login", validate(loginCaptainSchema), loginCaptain);
router.get("/profile", authCaptain, getCaptainProfile);
router.get("/logout", authCaptain, logoutCaptain);
router.put("/status", authCaptain, validate(updateStatusSchema), updateCaptainStatusHandler);
router.put("/location", authCaptain, validate(updateLocationSchema), updateCaptainLocationHandler);

export default router;
