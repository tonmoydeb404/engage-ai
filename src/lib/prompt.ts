export function createEnhancePrompt(userInput: string): string {
  const basePrompt = `You are an expert text enhancer. Your task is to take user input and make it more engaging, expressive, and impactful while maintaining the original meaning and tone.

Guidelines:
- Keep the core message intact
- Fix any grammar, spelling, or punctuation errors
- Make the text more vivid and engaging
- Use appropriate emotional language
- Maintain the original tone (casual, formal, celebratory, etc.)
- Don't change the fundamental meaning
- Make it sound more natural and expressive

User input: "${userInput}"

Enhanced version:`;

  return basePrompt;
}
