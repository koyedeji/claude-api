import Anthropic from "@anthropic-ai/sdk";
import { createMessageHistory } from "./message-history.js";
import {
  DEFAULT_MAX_TOKENS,
  DEFAULT_MAX_TOKENS_STREAM,
  DEFAULT_MODEL,
} from "./constants.js";
import {
  isTurnComplete,
  processStream,
  type StreamHandler,
} from "./helpers.js";

const client = new Anthropic();

type ChatOptions = Omit<
  Anthropic.Messages.MessageCreateParamsNonStreaming,
  "max_tokens" | "model" | "messages" | "system"
> & {
  max_tokens?: number;
  model?: Anthropic.Model;
};

type StreamOptions = ChatOptions & {
  handlers: StreamHandler;
};

class Chat {
  private history = createMessageHistory();
  private isHistoryEnabled = false;
  private systemPrompt:
    string | Anthropic.Messages.TextBlockParam[] | undefined;

  enableHistory(enabled: boolean) {
    this.isHistoryEnabled = enabled;
    return this;
  }

  resetHistory() {
    this.history.empty();
    return this;
  }

  setSystem(message: string | Anthropic.Messages.TextBlockParam[] | undefined) {
    this.systemPrompt = message;
    return this;
  }

  async send(text: string, options: ChatOptions = {}) {
    const { params, userMsg } = this.buildParams(text, options);

    const message = await client.messages.create(params);

    return { message, saved: this.manageHistory({ userMsg, message }) };
  }

  async stream(text: string, { handlers, ...remaining }: StreamOptions) {
    const { params, userMsg } = this.buildParams(text, {
      max_tokens: DEFAULT_MAX_TOKENS_STREAM,
      ...remaining,
    });
    const streamResp = client.messages.stream(params);

    for await (const event of streamResp) {
      processStream(event, handlers);
    }

    const message = await streamResp.finalMessage();

    return { message, saved: this.manageHistory({ userMsg, message }) };
  }

  private manageHistory({
    userMsg,
    message,
  }: {
    userMsg: Anthropic.UserMessageParam;
    message: Anthropic.Message;
  }) {
    if (!this.isHistoryEnabled || !isTurnComplete(message.stop_reason))
      return false;

    this.history.add([
      userMsg,
      { role: "assistant", content: message.content },
    ]);
    return true;
  }

  private buildParams(text: string, options: ChatOptions = {}) {
    const userMsg: Anthropic.UserMessageParam = { role: "user", content: text };

    const params = {
      model: DEFAULT_MODEL,
      max_tokens: DEFAULT_MAX_TOKENS,
      ...options,
      ...(this.systemPrompt &&
        this.systemPrompt.length > 0 && { system: this.systemPrompt }),
      messages: this.isHistoryEnabled
        ? [...this.history.store(), userMsg]
        : [userMsg],
    };
    return { userMsg, params };
  }
}

export const createChat = () => new Chat();
