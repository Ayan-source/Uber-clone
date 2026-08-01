import Joi from "joi";

export const registerUserSchema = Joi.object({
    name: Joi.object({
        firstname: Joi.string().min(2).max(50).required(),
        lastname: Joi.string().min(2).max(50).allow("", null)
    }).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

export const loginUserSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

export const registerCaptainSchema = Joi.object({
    name: Joi.object({
        firstname: Joi.string().min(2).max(50).required(),
        lastname: Joi.string().min(2).max(50).allow("", null)
    }).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    vehicle: Joi.object({
        color: Joi.string().min(3).max(20).required(),
        plate: Joi.string().min(3).max(20).required(),
        capacity: Joi.number().integer().min(1).max(10).required(),
        vehicleType: Joi.string().valid("car", "auto", "motorcycle").required()
    }).required(),
    socketId: Joi.string().allow("", null).strip(),
    status: Joi.string().valid("active", "inactive").strip(),
    location: Joi.object({
        ltd: Joi.number().min(-90).max(90),
        lng: Joi.number().min(-180).max(180)
    }).strip()
});

export const loginCaptainSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

export const updateStatusSchema = Joi.object({
    status: Joi.string().valid("active", "inactive").required()
});

export const updateLocationSchema = Joi.object({
    ltd: Joi.number().min(-90).max(90).required(),
    lng: Joi.number().min(-180).max(180).required()
});
