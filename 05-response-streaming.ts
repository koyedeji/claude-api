import { createChat } from "./lib/chat.js";

// Notes: see ./note/05-response-streaming.md

const chat = createChat();

chat.enableHistory(true);

try {
  await chat.stream("Write 200 words about the planet Mars", {
    handlers: {
      onStart: () => {
        console.log("Thinking....\n");
      },
      onText: (text) => process.stdout.write(text),
      onStop: (reason) => {
        console.log(reason);
      },
    },
  });
} catch (err) {
  console.error(err);
}
