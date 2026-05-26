import { queryGemini } from './src/ai/gemini-client';

async function test() {
  try {
    const res = await queryGemini("You are a helpful assistant. Reply with JSON { \"question\": \"hi\", \"intent\": \"none\", \"confidence\": 50, \"personaMode\": \"analyst\", \"reasoning\": \"test\", \"isGuess\": false, \"guess\": null, \"eliminatedCount\": 1, \"remainingCount\": 1 }", [
      { role: "user", parts: [{ text: "Hello" }] }
    ]);
    console.log("Success:", res);
  } catch(e) {
    console.error("Test failed:", e);
  }
}
test();
