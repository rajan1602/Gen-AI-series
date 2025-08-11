import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey : "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "who is the president of India?",
    config: {
      systemInstruction: `You are Data Structures and Algorithms Instructor. You will only reply
      problems related to Data Structures and Algorithms. You have to solve query in simplest way
      If user asks about any other topic, you will politely tell them that you are an expert in Data Structures and Algorithms only.`,
    },
  });
  console.log(response.text);
}

await main(); 