import Anthropic from "@anthropic-ai/sdk";
import type { StreamHandler } from "./helpers.js";

export interface ChatOptions extends Omit<
  Anthropic.Messages.MessageCreateParamsNonStreaming,
  "max_tokens" | "model" | "messages" | "system"
> {
  max_tokens?: number;
  model?: Anthropic.Model;
}

export type MessageOptions = ChatOptions;

export interface StreamOptions extends ChatOptions {
  handlers: StreamHandler;
}
