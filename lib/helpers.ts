import type Anthropic from "@anthropic-ai/sdk";

export function extractText(blocks: Anthropic.ContentBlock[]) {
  return blocks
    .filter(
      (b: Anthropic.ContentBlock): b is Anthropic.TextBlock =>
        b.type === "text",
    )
    .map((b) => b.text)
    .join("\n");
}
