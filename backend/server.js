import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import imageRouter from './routes/images.route.js';
import voteRouter from './routes/votes.route.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

// Import routes
app.get("/", (req, res) => {
    res.send("Welcome to the Cats API");
});
app.use("/api/v1/images", imageRouter);
app.use("/api/v1/vote", voteRouter);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    })
    .catch((err) => console.error("Could not connect to MongoDB", err));