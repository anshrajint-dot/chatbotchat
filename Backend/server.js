import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer();

const genAI = new GoogleGenerativeAI(process.env.AIzaSyAJTY4SX7A4Qk5DBGPps1YkZmaKhP48XZQ);

app.post("/voice", upload.single("audio"), async (req, res) => {
  try {
    const prompt = req.body.text;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    res.json({ reply: result.response.text() });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.toString() });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
