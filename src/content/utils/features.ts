import { createGeminiClient } from "@/lib/gemini";
import { createEnhancePrompt } from "@/lib/prompt";
import { apiKeyStorage } from "@/lib/storage";

export async function enhanceText(input: Element) {
  const userInput = input.textContent;
  const apiKey = await apiKeyStorage.getApiKey();

  if (!apiKey) {
    throw new Error("API key not found. Please set your Gemini API key first.");
  }

  const geminiClient = createGeminiClient(apiKey);
  const prompt = createEnhancePrompt(userInput);

  try {
    const enhancedText = await geminiClient.generateContent(prompt);
    input.innerHTML = enhancedText;
  } catch (error) {
    throw new Error(
      `Failed to enhance text: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
}
