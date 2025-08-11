import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

const ai = new GoogleGenAI({apiKey : "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"});

// const History = [];
const chats = ai.chats.create({
  //const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    History:[],
  });
  
async function main() {
    const userProblem = readlineSync.question('You: ');
    const response = await chats.sendMessage({
        message: userProblem,
    });
    console.log(response.text);
    main();
}
main();