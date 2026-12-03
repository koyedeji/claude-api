import { createChat } from "./lib/chat.js";

// Notes: see ./note/01-make-request.md

const chat = createChat();

try {
  const { message } = await chat.send(
    "What is quantum computing? Respond in one sentence",
  );
  for (const block of message.content) {
    if (block.type === "text") {
      console.log(block.text);
    }
  }
} catch (err) {
  console.error(err);
}
