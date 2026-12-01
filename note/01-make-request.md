# Making a Request

> Code: [`01-make-request.ts`](../01-make-request.ts)
>
> Source: https://academy.claude.com/courses/building-with-the-claude-api/making-a-request

## Key takeaways (making an API request)

You need the following to start making requests to the Claude API:

1. An API key from the Claude Console
2. An official Anthropic SDK or the API endpoints

## Key API components

- **model**: The name of the model to use for the request
- **max_tokens**: A safety mechanism. Claude will stop generating a response when this limit is reached, even if it has more to say
- **messages**: The conversation between the user and Claude. Each message is either a user message (your message) or an assistant message (Claude's response)
