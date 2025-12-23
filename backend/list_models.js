
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function listModels() {
  try {
    const response = await ai.models.list();
    console.log("Keys:", Object.keys(response));
    console.log("pageInternal keys:", Object.keys(response.pageInternal || {}));
    if (response.pageInternal && response.pageInternal.models) {
        console.log("Available 'flash' models:");
        for (const model of response.pageInternal.models) {
            if (model.name.includes("flash")) {
                console.log(`- ${model.name}`);
            }
        }
    } else {
        console.log("No models found in response.pageInternal");
    }
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
