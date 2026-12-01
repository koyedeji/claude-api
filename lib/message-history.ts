import type Anthropic from "@anthropic-ai/sdk";

// usage: use when you want Claude to remember previous conversations
class MessageHistory {
  protected messages: Anthropic.MessageParam[] = [];

  constructor(initialMsg: Anthropic.MessageParam[] = []) {
    this.messages = [...initialMsg];
  }

  store() {
    return [...this.messages];
  }

  add(message: Anthropic.MessageParam[]) {
    this.messages.push(...message);
  }

  empty() {
    this.messages = [];
  }
}

export const createMessageHistory = (
  initialMessage: Anthropic.MessageParam[] = [],
) => {
  return new MessageHistory(initialMessage);
};
