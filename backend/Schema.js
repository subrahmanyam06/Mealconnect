import mongoose from "mongoose";

const foods = new mongoose.Schema(
    {
        foodName: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        foodType: {
            type: String,
            required: true,
            enum: ["Veg", "Non-Veg"]
        },
        quantity: {
            type: String,
            required: true,
            trim: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String,
            required: true
        },
        validUntil: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
        collection: "mealconnect"
    }
);

const food = mongoose.model("Food", foods);

export default food;