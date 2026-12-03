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

export interface StreamHandler {
  onText(msg: string): void;
  onStop(reason: Anthropic.StopReason | null): void;
  onStart(): void;
}

export function processStream(
  event: Anthropic.Messages.RawMessageStreamEvent,
  streamHandlers: StreamHandler,
) {
  switch (event.type) {
    case "content_block_delta":
      if (event.delta.type === "text_delta") {
        streamHandlers.onText(event.delta.text);
      }
      break;
    case "message_delta":
      streamHandlers.onStop(event.delta.stop_reason);
      break;
    case "message_start":
      streamHandlers.onStart();
      break;
  }
}
export function isTurnComplete(reason: Anthropic.StopReason | null) {
  return reason === "end_turn" || reason === "stop_sequence";
}
