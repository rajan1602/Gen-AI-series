// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({apiKey : "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "What is array, explain in short",
//   });
//   console.log(response.text);
// }

// main();


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey : "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts:[{text: "Hii I'm Rajan"}]
      },
      {
        role:'model',
        parts: [{text: 'Im an AI assistant. How can I help you today?'}]
      },
      {
        role: "user",
        parts: [{text: "What is my name?"}]
      }
    ]
  });
  console.log(response.text);
}

main();