# Response Streaming

> Code: [`05-response-streaming.ts`](../05-response-streaming.ts)
>
> Source: https://academy.claude.com/courses/building-with-the-claude-api/response-streaming

## What it is

Response streaming sends text back to the user while Claude is still generating it, instead of waiting for the full response before replying.

## Stream events

Claude sends these events while it generates a response:

- **`message_start`** → a new message is being sent
- **`content_block_start`** → a new block starts (text, tool use, or other content)
- **`content_block_delta`** → chunks of the generated text
- **`content_block_stop`** → the current content block is complete
- **`message_delta`** → top-level updates to the message, such as the stop reason and usage
- **`message_stop`** → the message is complete

## Key takeaways

- Streaming improves the user experience: users see text as soon as Claude produces it.
- `content_block_delta` carries the text Claude generates for the request.
