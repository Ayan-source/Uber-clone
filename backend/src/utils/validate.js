import { ApiError } from "./ApiError.js";

const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const messages = error.details.map((detail) => detail.message);
            return next(new ApiError(400, "Validation error", messages));
        }
        next();
    };
};

export default validate;
