import { GoogleGenAI } from "@google/genai";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({});

app.post("/generate", async (req, res) => {
  const { prompt, configuration } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a React component based on this prompt: "${prompt}".
      
      Configuration:
      - Styling: ${configuration.stylingSystem} (Use standard utility classes)
      - Syntax: ${configuration.componentSyntax}
      - Language: ${configuration.language}
      - Props: ${configuration.propsDefinition}
      
      Constraints:
      - Use ONLY the 'lucide-react' library for icons. DO NOT use any other external libraries.
      - Ensure the component is exported as the default export.
      - Always import React and any hooks (useState, useEffect, useRef, etc.) used in the component.
      - If using a functional component (which is preferred), export it at the end of the file like "export default ComponentName;".
      
      Return ONLY the code, no markdown backticks.`,
    });

    const generatedText = typeof response.text === 'function' ? response.text() : response.text;
    
    res.json({ code: generatedText });
  } catch (error) {
    console.error("Error generating content:", error);
    res.status(500).json({ error: "Failed to generate component" });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});