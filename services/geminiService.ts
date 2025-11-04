import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MCQ_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "The multiple-choice question text."
    },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "An array of exactly 4 possible answers. One must be correct."
    },
    correctAnswer: {
      type: Type.STRING,
      description: "The correct answer, which must exactly match one of the strings in the 'options' array."
    },
  },
  required: ['question', 'options', 'correctAnswer']
};

const QUIZ_SCHEMA = {
  type: Type.ARRAY,
  items: MCQ_SCHEMA,
  description: "A list of multiple-choice questions based on the provided text."
};


/**
 * Generates Multiple Choice Questions (MCQs) based on the provided text content.
 * @param content The text content from a PDF or a user-provided topic.
 * @param difficulty The desired difficulty of the questions ('Easy', 'Medium', 'Hard').
 * @param numQuestions The exact number of questions to generate.
 * @returns A promise that resolves to an array of Question objects.
 */
export async function generateMCQs(content: string, difficulty: string, numQuestions: number): Promise<Question[]> {
  try {
    const prompt = `Based on the following content, please generate a quiz with exactly ${numQuestions} multiple-choice questions at a ${difficulty} difficulty level. Each question should have 4 options. Ensure the questions are relevant and test key concepts from the text.\n\nCONTENT:\n---\n${content}\n---`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: QUIZ_SCHEMA,
        temperature: 0.7,
        // FIX: Moved systemInstruction inside the config object.
        systemInstruction: "You are an AI quiz master specializing in creating engaging and educational multiple-choice quizzes. Based on the user's provided content, difficulty, and number of questions, generate a quiz that accurately tests knowledge. Questions should be thought-provoking and well-formed. Ensure each question has exactly four options, with one clear correct answer. The correct answer must be one of the provided options. Adhere strictly to the requested number of questions and difficulty level."
      },
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText);

    // Basic validation to ensure the response is in the expected format
    if (Array.isArray(questions) && questions.every(q => q.question && Array.isArray(q.options) && q.correctAnswer)) {
      return questions as Question[];
    } else {
      throw new Error("Invalid response format from AI model.");
    }

  } catch (error) {
    console.error("Error generating MCQs with Gemini:", error);
    throw new Error("Failed to generate quiz. The AI model may be experiencing issues or the content was not suitable.");
  }
}
