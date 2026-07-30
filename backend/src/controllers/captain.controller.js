import { ApiResponse } from "../utils/ApiResponse.js";
import {
    createCaptain,
    findCaptainById,
    authenticateCaptain,
    updateCaptainStatus,
    updateCaptainLocation,
    generateToken
} from "../services/captain.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
};

export const registerCaptain = async (req, res) => {
    const { firstname, lastname, email, password, color, plate, capacity, vehicleType } = req.body;

    const captain = await createCaptain({ firstname, lastname, email, password, color, plate, capacity, vehicleType });
    const token = generateToken(captain);

    res.cookie("token", token, cookieOptions);

    const captainResponse = await findCaptainById(captain._id);

    return res.status(201).json(
        new ApiResponse(201, { captain: captainResponse, token }, "Captain registered successfully")
    );
};

export const loginCaptain = async (req, res) => {
    const { email, password } = req.body;

    const captain = await authenticateCaptain(email, password);
    const token = generateToken(captain);

    res.cookie("token", token, cookieOptions);

    const captainResponse = await findCaptainById(captain._id);

    return res.status(200).json(
        new ApiResponse(200, { captain: captainResponse, token }, "Captain logged in successfully")
    );
};

export const getCaptainProfile = async (req, res) => {
    const captain = await findCaptainById(req.captain._id);

    return res.status(200).json(
        new ApiResponse(200, captain, "Profile fetched successfully")
    );
};

export const logoutCaptain = async (req, res) => {
    res.clearCookie("token");

    return res.status(200).json(
        new ApiResponse(200, null, "Captain logged out successfully")
    );
};

export const updateCaptainStatusHandler = async (req, res) => {
    const { status } = req.body;
    const captain = await updateCaptainStatus(req.captain._id, status);

    return res.status(200).json(
        new ApiResponse(200, captain, "Status updated successfully")
    );
};

export const updateCaptainLocationHandler = async (req, res) => {
    const { ltd, lng } = req.body;
    const captain = await updateCaptainLocation(req.captain._id, ltd, lng);

    return res.status(200).json(
        new ApiResponse(200, captain, "Location updated successfully")
    );
};
