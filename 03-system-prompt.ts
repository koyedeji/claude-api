import { createChat } from "./lib/chat.js";
import { extractText } from "./lib/helpers.js";

// Notes: see ./note/03-system-prompt.md

const chat = createChat();

chat.enableHistory(true).setSystem(`You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
`);

try {
  const { message } = await chat.send("How do i solve 5x+2=3");
  console.log(extractText(message.content));
} catch (e) {
  console.error(e);
}
