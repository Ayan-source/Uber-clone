import { User } from "../models/user.model.js";
import { Captain } from "../models/captain.model.js";
import { ApiError } from "../utils/ApiError.js";
import { isBlacklistedToken as isBlacklistedUserToken } from "../services/user.service.js";
import { isBlacklistedToken as isBlacklistedCaptainToken } from "../services/captain.service.js";
import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        throw new ApiError(401, "Unauthorized - No token provided");
    }

    const blacklisted = await isBlacklistedUserToken(token);
    if (blacklisted) {
        throw new ApiError(401, "Unauthorized - Token is blacklisted");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
        throw new ApiError(401, "Unauthorized - User not found");
    }

    req.user = user;
    req.token = token;
    next();
};

export const authCaptain = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        throw new ApiError(401, "Unauthorized - No token provided");
    }

    const blacklisted = await isBlacklistedCaptainToken(token);
    if (blacklisted) {
        throw new ApiError(401, "Unauthorized - Token is blacklisted");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const captain = await Captain.findById(decoded.id).select("-password");
    if (!captain) {
        throw new ApiError(401, "Unauthorized - Captain not found");
    }

    req.captain = captain;
    req.token = token;
    next();
};
