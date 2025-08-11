import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

const ai = new GoogleGenAI({apiKey : "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"});

const History = [];
async function chatting(userProblem) {
History.push({
    role: "user",
    parts: [{text: userProblem}]
    });
// async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History
  });
  
    History.push({
      role: 'model',
      parts: [{text: response.text}]
    });
  console.log(response.text);
}
async function main() {
    const userProblem = readlineSync.question('You: ');
    await chatting(userProblem);
    main();
}
main();