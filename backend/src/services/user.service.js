import { User } from "../models/user.model.js";
import { BlacklistToken } from "../models/blacklistToken.model.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

const generateToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
};

const createUser = async ({ firstname, lastname, email, password }) => {
    const exists = await User.findOne({ email });
    if (exists) {
        throw new ApiError(400, "User already exists");
    }

    const user = await User.create({
        name: { firstname, lastname },
        email,
        password
    });

    return user;
};

const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

const findUserById = async (id) => {
    const user = await User.findById(id).select("-password");
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return user;
};

const authenticateUser = async (email, password) => {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new ApiError(401, "Invalid password");
    }

    return user;
};

const blacklistToken = async (token) => {
    const decoded = jwt.decode(token);
    const expiresAt = new Date(decoded.exp * 1000);
    await BlacklistToken.create({ token, expiresAt });
};

const isBlacklistedToken = async (token) => {
    return await BlacklistToken.findOne({ token });
};

export {
    generateToken,
    createUser,
    findUserByEmail,
    findUserById,
    authenticateUser,
    blacklistToken,
    isBlacklistedToken
};
