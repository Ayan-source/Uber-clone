import mongoose from "mongoose";
import bcrypt from "bcrypt";

const captainSchema = new mongoose.Schema({
    name: {
        firstname: {
            type: String,
            required: [true, "First name is required"],
            trim: true,
            minlength: [2, "First name must be at least 2 characters long"],
            maxlength: [50, "First name must be at most 50 characters long"]
        },
        lastname: {
            type: String,
            trim: true,
            minlength: [2, "Last name must be at least 2 characters long"],
            maxlength: [50, "Last name must be at most 50 characters long"]
        }
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        trim: true,
        minlength: [6, "Password must be at least 6 characters long"]
    },
    socketId: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "inactive"
    },
    vehicle: {
        color: {
            type: String,
            required: [true, "Vehicle color is required"],
            trim: true
        },
        plate: {
            type: String,
            required: [true, "Vehicle plate is required"],
            trim: true,
            unique: true
        },
        capacity: {
            type: Number,
            required: [true, "Vehicle capacity is required"],
            min: [1, "Capacity must be at least 1"]
        },
        vehicleType: {
            type: String,
            required: [true, "Vehicle type is required"],
            enum: ["car", "auto", "motorcycle"]
        }
    },
    location: {
        ltd: {
            type: Number,
            default: null
        },
        lng: {
            type: Number,
            default: null
        }
    }
}, { timestamps: true });

captainSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

export const Captain = mongoose.model("Captain", captainSchema);
