import Anthropic from "@anthropic-ai/sdk";
import { createMessageHistory } from "./lib/message-history.js";

// Notes: see ./note/01-make-request.md

const client = new Anthropic();

const history = createMessageHistory([
  {
    role: "user",
    content: "What is quantum computing? Answer in one sentence",
  },
]);

const message = await client.messages.create({
  model: "claude-haiku-4-5", // The name of the model used for the request
  max_tokens: 1000, // A Safety limit on response length
  messages: history.store(), // conversation history sent to claude (user message, assistant message)
});

for (const block of message.content) {
  if (block.type === "text") {
    console.log(block.text);
  }
}
