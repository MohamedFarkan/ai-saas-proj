import OpenAI from "openai";
import dotenv from 'dotenv';
import { sql } from '../configs/db.js';
import cloudinary from '../configs/cloudinary.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-extraction');

dotenv.config();

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "AI SaaS Platform",
  }
});

const AI_MODEL = process.env.AI_MODEL || "meta-llama/llama-3.3-70b-instruct:free";

export const generateArticle = async (req, res) => {
  const { prompt } = req.body;
  const userId = req.auth?.userId;
  
  console.log(`--- New Article Request (OpenRouter) ---`);
  console.log(`Prompt: ${prompt}`);
  console.log(`User ID: ${userId || 'anonymous'}`);

  if (!process.env.OPENROUTER_API_KEY) {
    console.error("❌ OPENROUTER_API_KEY is missing.");
    return res.status(500).json({ error: "OpenRouter API Key is not configured correctly on the server." });
  }

  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  try {
    const response = await openai.chat.completions.create({
      model: AI_MODEL,
      messages: [
        { 
          role: "system", 
          content: "You are a professional content creator and SEO expert. Generate high-quality, engaging, and informative articles based on the user's prompt. YOU MUST USE MARKDOWN FOR FORMATTING. Use bold for emphasis, bullet points for lists, and proper H1, H2, H3 headers for structure." 
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = response.choices[0].message.content;

    console.log("Article generated successfully via OpenRouter, saving to DB...");

    // Save to database
    try {
      await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId || 'anonymous'}, ${prompt}, ${content}, 'article')`;
      console.log("Saved to DB.");
    } catch (dbError) {
      console.error("Database Insertion Error:", dbError.message);
    }

    res.json({ content });
  } catch (error) {
    console.error("OpenRouter Article Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate article" });
  }
};

export const generateImage = async (req, res) => {
  const { prompt } = req.body;
  const userId = req.auth?.userId;

  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  try {
    const formData = new FormData();
    formData.append('prompt', prompt);

    const response = await fetch('https://clipdrop-api.co/text-to-image/v1', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.CLIPDROP_API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Clipdrop API error: ${response.status} ${errorText}`);
    }

    const buffer = await response.arrayBuffer();
    const base64Image = Buffer.from(buffer).toString('base64');
    const dataUrl = `data:image/png;base64,${base64Image}`;

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(dataUrl, {
      folder: 'ai-saas/generated-images',
    });

    const imageUrl = uploadResponse.secure_url;

    // Save to database
    try {
      await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId || 'anonymous'}, ${prompt}, ${imageUrl}, 'image')`;
      console.log("Image saved to DB.");
    } catch (dbError) {
      console.error("Database Insertion Error:", dbError.message);
    }

    res.json({ content: imageUrl });
  } catch (error) {
    console.error("Image Generation Error:", error);
    res.status(500).json({ error: "Failed to generate image" });
  }
};

export const removeBackground = async (req, res) => {
  const file = req.file;
  const userId = req.auth?.userId;

  if (!file) return res.status(400).json({ error: "Image file is required" });

  try {
    const formData = new FormData();
    formData.append('image_file', new Blob([file.buffer], { type: file.mimetype }), file.originalname);

    const response = await fetch('https://clipdrop-api.co/remove-background/v1', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.CLIPDROP_API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Clipdrop API error: ${response.status} ${errorText}`);
    }

    const buffer = await response.arrayBuffer();
    const base64Image = Buffer.from(buffer).toString('base64');
    const dataUrl = `data:image/png;base64,${base64Image}`;

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(dataUrl, {
      folder: 'ai-saas/background-removed',
    });

    const imageUrl = uploadResponse.secure_url;

    // Save to database
    try {
      await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId || 'anonymous'}, 'Background Removal: ${file.originalname}', ${imageUrl}, 'bg-removal')`;
      console.log("Background removal saved to DB.");
    } catch (dbError) {
      console.error("Database Insertion Error:", dbError.message);
    }

    res.json({ content: imageUrl });
  } catch (error) {
    console.error("Background Removal Error:", error);
    res.status(500).json({ error: "Failed to remove background" });
  }
};

export const analyzeResume = async (req, res) => {
  const file = req.file;
  const userId = req.auth?.userId;

  if (!file) return res.status(400).json({ error: "Resume file (PDF) is required" });

  try {
    let text = "";
    if (file.mimetype === 'application/pdf') {
      const data = await pdf(file.buffer);
      text = data.text;
    } else {
      text = file.buffer.toString('utf-8');
    }

    if (!text.trim()) {
      throw new Error("Could not extract text from the file.");
    }

    const prompt = `Analyze the following resume and provide:
    1. A summary of the candidate's profile.
    2. Key strengths.
    3. Areas for improvement/optimization.
    4. A score out of 10.
    
    Resume Text:
    ${text}`;

    const response = await openai.chat.completions.create({
      model: AI_MODEL,
      messages: [
        {
          role: "system",
          content: "You are an expert HR consultant and career coach. Analyze the provided resume text thoroughly and provide constructive, actionable feedback to help the candidate improve their chances of getting hired. YOU MUST USE MARKDOWN FOR FORMATTING. Use headers, bold text, and lists to make the analysis easy to read."
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.5,
      max_tokens: 1000,
    });

    const analysis = response.choices[0].message.content;

    // Save to database
    try {
      await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId || 'anonymous'}, 'Resume Analysis: ${file.originalname}', ${analysis}, 'resume-analysis')`;
      console.log("Resume analysis saved to DB.");
    } catch (dbError) {
      console.error("Database Insertion Error:", dbError.message);
    }

    res.json({ content: analysis });
  } catch (error) {
    console.error("OpenRouter Resume Analysis Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze resume. Make sure it's a valid PDF or text file." });
  }
};
