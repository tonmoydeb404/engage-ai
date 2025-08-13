import { createGeminiClient } from "@/lib/gemini";
import { createEnhancePrompt } from "@/lib/prompt";
import { apiKeyStorage } from "@/lib/storage";

export async function enhanceText(input: Element, button: HTMLButtonElement) {
  const userInput = input.textContent;
  const apiKey = await apiKeyStorage.getApiKey();
  button.dataset.state = "loading";

  if (!apiKey) {
    throw new Error("API key not found. Please set your Gemini API key first.");
  }

  const geminiClient = createGeminiClient(apiKey);
  const prompt = createEnhancePrompt(userInput);

  try {
    let isFirstChunk = true;
    await geminiClient.streamContent(prompt, (chunk: string) => {
      if (isFirstChunk) {
        input.innerHTML = "";
        isFirstChunk = false;
      }
      input.innerHTML += chunk;
    });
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
