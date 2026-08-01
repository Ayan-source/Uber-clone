import { Captain } from "../models/captain.model.js";
import { BlacklistToken } from "../models/blacklistToken.model.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

const generateToken = (captain) => {
    return jwt.sign({ id: captain._id }, process.env.JWT_SECRET, { expiresIn: "24h" });
};

const createCaptain = async ({ firstname, lastname, email, password, color, plate, capacity, vehicleType }) => {
    const exists = await Captain.findOne({ email });
    if (exists) {
        throw new ApiError(400, "Captain already exists");
    }

    const captain = await Captain.create({
        name: { firstname, lastname },
        email,
        password,
        vehicle: { color, plate, capacity, vehicleType }
    });

    return captain;
};

const findCaptainByEmail = async (email) => {
    return await Captain.findOne({ email });
};

const findCaptainById = async (id) => {
    const captain = await Captain.findById(id).select("-password");
    if (!captain) {
        throw new ApiError(404, "Captain not found");
    }
    return captain;
};

const authenticateCaptain = async (email, password) => {
    const captain = await Captain.findOne({ email });
    if (!captain) {
        throw new ApiError(404, "Captain not found");
    }

    const isMatch = await captain.comparePassword(password);
    if (!isMatch) {
        throw new ApiError(401, "Invalid password");
    }

    return captain;
};

const updateCaptainStatus = async (id, status) => {
    const captain = await Captain.findByIdAndUpdate(
        id,
        { status },
        { new: true }
    ).select("-password");

    return captain;
};

const updateCaptainLocation = async (id, ltd, lng) => {
    const captain = await Captain.findByIdAndUpdate(
        id,
        { location: { ltd, lng } },
        { new: true }
    ).select("-password");

    return captain;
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
    createCaptain,
    findCaptainByEmail,
    findCaptainById,
    authenticateCaptain,
    updateCaptainStatus,
    updateCaptainLocation,
    blacklistToken,
    isBlacklistedToken
};
