import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import food from "./Schema.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const port = process.env.PORT || 3000;

const dbconnection = async () => {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL environment variable is not defined");
        }
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error.message);
    }
};

dbconnection();

app.get("/", async (req, res) => {
    try {
        const x = await food.find();
        return res.status(200).json({ message: "Data retrieved", x });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.get("/:id", async (req, res) => {
    try {
        const x = await food.findById(req.params.id);

        if (!x) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Single data retrieved", x });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.post("/", async (req, res) => {
    try {
        await food.create(req.body);
        return res.status(200).json({ message: "Added" });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.put("/:id", async (req, res) => {
    try {
        const x = await food.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!x) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Updated successfully", x });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.delete("/:id", async (req, res) => {
    try {
        const x = await food.findByIdAndDelete(req.params.id);

        if (!x) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Deleted successfully", x });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.listen(port, "0.0.0.0", () => {
    console.log(`connected to backend on port ${port}`);
});