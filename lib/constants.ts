import Anthropic from "@anthropic-ai/sdk";

export const DEFAULT_MODEL: Anthropic.Model = "claude-sonnet-5-5";
export const DEFAULT_MAX_TOKENS = 16_000;
export const DEFAULT_MAX_TOKENS_STREAM = 25_000;
