import { createChat } from "./lib/chat.js";
import { extractText } from "./lib/helpers.js";

// Notes: see ./note/04-temperature.md

const chat = createChat();

try {
  const { message } = await chat.send(
    `Does alien exit? Consider reputable evidence documented by humans and think carefully before your response. Your answer should be YES or No and anothing more`,
  );
  console.log(extractText(message.content));
} catch (e) {
  console.error(e);
}
