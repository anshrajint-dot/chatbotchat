import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// const upload = multer();

const ai = new GoogleGenAI({apiKey:process.env.GOOGLE_API_KEY});

app.post("/voice",async (req, res) => {
  try {
    const prompt = req.body.text;
    console.log("Received prompt:", prompt);
    const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
     });
    res.json({ reply:response.text});
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.toString() });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
