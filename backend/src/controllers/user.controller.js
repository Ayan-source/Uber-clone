import { ApiResponse } from "../utils/ApiResponse.js";
import {
    createUser,
    findUserById,
    authenticateUser,
    generateToken
} from "../services/user.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
};

export const registerUser = async (req, res) => {
    console.log(req.body)
    const { name: { firstname, lastname }, email, password } = req.body;

    const user = await createUser({ firstname, lastname, email, password });
    const token = generateToken(user);

    res.cookie("token", token, cookieOptions);

    const userResponse = await findUserById(user._id);

    return res.status(201).json(
        new ApiResponse(201, { user: userResponse, token }, "User registered successfully")
    );
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await authenticateUser(email, password);
    const token = generateToken(user);

    res.cookie("token", token, cookieOptions);

    const userResponse = await findUserById(user._id);

    return res.status(200).json(
        new ApiResponse(200, { user: userResponse, token }, "User logged in successfully")
    );
};

export const getProfile = async (req, res) => {
    const user = await findUserById(req.user._id);

    return res.status(200).json(
        new ApiResponse(200, user, "Profile fetched successfully")
    );
};

export const logoutUser = async (req, res) => {
    res.clearCookie("token");

    return res.status(200).json(
        new ApiResponse(200, null, "User logged out successfully")
    );
};
