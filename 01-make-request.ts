import { createChat } from "./lib/chat.js";
import { extractText } from "./lib/helpers.js";

// Notes: see ./note/01-make-request.md

const chat = createChat();
chat.setEnableHistory(true);

try {
  const first = await chat.send(
    "What is quantum computing? Respond in one sentence",
  );
  console.log(extractText(first.content));

  const second = await chat.send("write another sentence");
  console.log(extractText(second.content));
} catch (err) {
  console.error(err);
}
