# Multi-Turn Conversation

> Code: [`02-multi-turn-conversation.ts`](../02-multi-turn-conversation.ts)
>
> Source: https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations
>
> Doc: https://platform.claude.com/docs/en/build-with-claude/working-with-messages#multiple-conversational-turns

## Key takeaways

- The Messages API is stateless by default
- To continue a conversation, previous responses need to be added to the follow-up request as assistant messages

## Claude message types

- **user message**: The message you send to Claude
- **assistant message**: The response from Claude

> **Note:** Keep the assistant message unchanged when including it in the conversation history.
