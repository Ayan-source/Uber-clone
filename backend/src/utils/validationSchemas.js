import Joi from "joi";

export const registerUserSchema = Joi.object({
    name: Joi.object({
        firstname: Joi.string().min(2).max(50).required()
            .messages({
                "string.min": "First name must be at least 2 characters long",
                "string.max": "First name must be at most 50 characters long",
                "any.required": "First name is required",
                "string.empty": "First name cannot be empty"
            }),
        lastname: Joi.string().min(2).max(50).allow("", null)
            .messages({
                "string.min": "Last name must be at least 2 characters long",
                "string.max": "Last name must be at most 50 characters long"
            })
    }).required().messages({
        "any.required": "Name is required"
    }),
    email: Joi.string().email().required()
        .messages({
            "string.email": "Please enter a valid email address",
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty"
        }),
    password: Joi.string().min(6).required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required",
            "string.empty": "Password cannot be empty"
        })
});

export const loginUserSchema = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.email": "Please enter a valid email address",
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty"
        }),
    password: Joi.string().min(6).required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required",
            "string.empty": "Password cannot be empty"
        })
});

export const registerCaptainSchema = Joi.object({
    name: Joi.object({
        firstname: Joi.string().min(2).max(50).required()
            .messages({
                "string.min": "First name must be at least 2 characters long",
                "string.max": "First name must be at most 50 characters long",
                "any.required": "First name is required",
                "string.empty": "First name cannot be empty"
            }),
        lastname: Joi.string().min(2).max(50).allow("", null)
            .messages({
                "string.min": "Last name must be at least 2 characters long",
                "string.max": "Last name must be at most 50 characters long"
            })
    }).required().messages({
        "any.required": "Name is required"
    }),
    email: Joi.string().email().required()
        .messages({
            "string.email": "Please enter a valid email address",
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty"
        }),
    password: Joi.string().min(6).required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required",
            "string.empty": "Password cannot be empty"
        }),
    vehicle: Joi.object({
        color: Joi.string().min(3).max(20).required()
            .messages({
                "string.min": "Vehicle color must be at least 3 characters long",
                "string.max": "Vehicle color must be at most 20 characters long",
                "any.required": "Vehicle color is required",
                "string.empty": "Vehicle color cannot be empty"
            }),
        plate: Joi.string().min(3).max(20).required()
            .messages({
                "string.min": "Vehicle plate must be at least 3 characters long",
                "string.max": "Vehicle plate must be at most 20 characters long",
                "any.required": "Vehicle plate is required",
                "string.empty": "Vehicle plate cannot be empty"
            }),
        capacity: Joi.number().integer().min(1).max(10).required()
            .messages({
                "number.min": "Vehicle capacity must be at least 1",
                "number.max": "Vehicle capacity must be at most 10",
                "number.integer": "Vehicle capacity must be a whole number",
                "any.required": "Vehicle capacity is required",
                "number.base": "Vehicle capacity must be a number"
            }),
        vehicleType: Joi.string().valid("car", "auto", "motorcycle").required()
            .messages({
                "any.valid": "Vehicle type must be car, auto, or motorcycle",
                "any.required": "Vehicle type is required",
                "any.only": "Vehicle type must be car, auto, or motorcycle"
            })
    }).required().messages({
        "any.required": "Vehicle details are required"
    }),
    socketId: Joi.string().allow("", null).strip(),
    status: Joi.string().valid("active", "inactive").strip(),
    location: Joi.object({
        ltd: Joi.number().min(-90).max(90),
        lng: Joi.number().min(-180).max(180)
    }).strip()
});

export const loginCaptainSchema = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.email": "Please enter a valid email address",
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty"
        }),
    password: Joi.string().min(6).required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required",
            "string.empty": "Password cannot be empty"
        })
});

export const updateStatusSchema = Joi.object({
    status: Joi.string().valid("active", "inactive").required()
        .messages({
            "any.valid": "Status must be active or inactive",
            "any.required": "Status is required",
            "any.only": "Status must be active or inactive"
        })
});

export const updateLocationSchema = Joi.object({
    ltd: Joi.number().min(-90).max(90).required()
        .messages({
            "number.min": "Latitude must be at least -90",
            "number.max": "Latitude must be at most 90",
            "any.required": "Latitude is required",
            "number.base": "Latitude must be a number"
        }),
    lng: Joi.number().min(-180).max(180).required()
        .messages({
            "number.min": "Longitude must be at least -180",
            "number.max": "Longitude must be at most 180",
            "any.required": "Longitude is required",
            "number.base": "Longitude must be a number"
        })
});
