import { createChat } from "./lib/chat.js";
import { extractText, printWith } from "./lib/helpers.js";

// Notes: see ./note/02-multi-turn-conversation.md

const chat = createChat();

// Enable chat history: Ensure assistants and user messages are always included in all follow-up requests
// Disable to compare Claude response on second turn
chat.enableHistory(true);

try {
  const { message: first } = await chat.send(
    "What is quantum computing? respond in one sentence",
  );
  console.log(printWith("*", "First Response"));
  console.log(extractText(first.content));

  const { message: second } = await chat.send("write another sentence");
  console.log(printWith("*", "Second Response"));
  console.log(extractText(second.content));
} catch (e) {
  console.error(e);
}
