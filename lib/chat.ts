import Anthropic from "@anthropic-ai/sdk";
import { createMessageHistory } from "./message-history.js";
import { DEFAULT_MAX_TOKENS, DEFAULT_MODEL } from "./constants.js";

const client = new Anthropic();

type ChatOptions = Omit<
  Anthropic.Messages.MessageCreateParamsNonStreaming,
  "max_tokens" | "model" | "messages"
> & {
  max_tokens?: number;
  model?: Anthropic.Model;
};

class Chat {
  private history = createMessageHistory();
  private isHistoryEnabled = false;

  setEnableHistory(val: boolean) {
    this.isHistoryEnabled = val;
  }

  resetHistory() {
    this.history.empty();
  }

  async send(text: string, options: ChatOptions = {}) {
    const userMsg: Anthropic.MessageParam = { role: "user", content: text };
    const message = await client.messages.create({
      model: DEFAULT_MODEL,
      max_tokens: DEFAULT_MAX_TOKENS,
      ...options,
      messages: this.isHistoryEnabled
        ? [...this.history.store(), userMsg]
        : [userMsg],
    });

    const complete =
      message.stop_reason === "end_turn" ||
      message.stop_reason === "stop_sequence";

    if (this.isHistoryEnabled) {
      if (!complete) {
        throw new Error(
          `The history was not saved: stop_reason=${message.stop_reason ?? ""}`,
          { cause: message },
        );
      }
      this.history.add([
        userMsg,
        { role: "assistant", content: message.content },
      ]);
    }

    return message;
  }
}

export const createChat = () => {
  return new Chat();
};
