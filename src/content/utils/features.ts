import { createEnhancePrompt } from "@/lib/prompt";
import { apiKeyStorage } from "@/lib/storage";
import { GoogleGenAI } from "@google/genai";

export async function enhanceText(input: Element, button: HTMLButtonElement) {
  const userInput = input.textContent;
  const apiKey = await apiKeyStorage.getApiKey();
  button.dataset.state = "loading";

  if (!apiKey) {
    throw new Error("API key not found. Please set your Gemini API key first.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const prompt = createEnhancePrompt(userInput);

  try {
    let isFirstChunk = true;
    const response = await ai.models.generateContentStream({
      contents: prompt,
      model: "gemini-2.5-flash",
    });
    for await (const chunk of response) {
      if (isFirstChunk) {
        input.innerHTML = "";
        isFirstChunk = false;
      }
      console.log(chunk.text);
      input.innerHTML += chunk.text;
    }
  } catch (error) {
    throw new Error(
      `Failed to enhance text: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  } finally {
    button.dataset.state = "idle";
  }
}
