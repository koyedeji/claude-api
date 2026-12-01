import type Anthropic from "@anthropic-ai/sdk";

export function printWith(char: string, msg: string) {
  const lenght = msg.length;
  return (
    char.repeat(Math.ceil(lenght / 2)) +
    msg +
    char.repeat(Math.ceil(lenght / 2))
  );
}

export function extractText(blocks: Anthropic.ContentBlock[]) {
  return blocks
    .filter(
      (b: Anthropic.ContentBlock): b is Anthropic.TextBlock =>
        b.type === "text",
    )
    .map((b) => b.text)
    .join("\n");
}
