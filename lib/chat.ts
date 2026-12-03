import Anthropic from "@anthropic-ai/sdk";
import type { ChatOptions, MessageOptions, StreamOptions } from "./types.js";
import { createMessageHistory } from "./message-history.js";
import { isTurnComplete, processStream } from "./helpers.js";

import {
  DEFAULT_MAX_TOKENS,
  DEFAULT_MAX_TOKENS_STREAM,
  DEFAULT_MODEL,
} from "./constants.js";

const client = new Anthropic();

class Chat {
  private history = createMessageHistory();
  private isHistoryEnabled = false;
  private system: string | Anthropic.Messages.TextBlockParam[] = "";

  enableHistory(enabled: boolean) {
    this.isHistoryEnabled = enabled;
    return this;
  }

  resetHistory() {
    this.history.empty();
    return this;
  }

  setSystem(message: string | Anthropic.Messages.TextBlockParam[]) {
    this.system = message;
    return this;
  }

  async send(text: string, options: MessageOptions = {}) {
    const { params, userMsg } = this.buildParams(text, options);
    const message = await client.messages.create(params);

    return { message, saved: this.manageHistory({ userMsg, message }) };
  }

  async stream(text: string, { handlers, ...remaining }: StreamOptions) {
    const { params, userMsg } = this.buildParams(text, {
      max_tokens: DEFAULT_MAX_TOKENS_STREAM,
      ...remaining,
    });
    const streamResponse = client.messages.stream(params);

    for await (const event of streamResponse) {
      processStream(event, handlers);
    }

    const message = await streamResponse.finalMessage();

    return { message, saved: this.manageHistory({ userMsg, message }) };
  }

  private manageHistory({
    userMsg,
    message,
  }: {
    userMsg: Anthropic.UserMessageParam;
    message: Anthropic.Message;
  }) {
    if (!(this.isHistoryEnabled || isTurnComplete(message.stop_reason))) {
      return false;
    }

    this.history.add([
      userMsg,
      { role: "assistant", content: message.content },
    ]);

    return true;
  }

  private buildParams(text: string, options: ChatOptions = {}) {
    const userMsg: Anthropic.UserMessageParam = { role: "user", content: text };

    const messages: Anthropic.MessageParam[] = this.isHistoryEnabled
      ? [...this.history.store(), userMsg]
      : [userMsg];

    const hasSystem = Boolean(this.system && this.system.length > 0);

    const params = {
      model: DEFAULT_MODEL,
      max_tokens: DEFAULT_MAX_TOKENS,
      ...options,
      ...(hasSystem && { system: this.system }),
      messages,
    };
    return { userMsg, params };
  }
}

export const createChat = () => new Chat();
