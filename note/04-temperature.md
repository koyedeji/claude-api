# Temperature

> Code: [`04-temperature.ts`](../04-temperature.ts)
>
> Source: https://academy.claude.com/courses/building-with-the-claude-api/temperature
>
> Claude platform: https://platform.claude.com/docs/en/build-with-claude/working-with-messages

## What it is

Temperature is a decimal between 0 and 1 (default 1.0) that controls how predictable or creative Claude's responses are. Low values make Claude pick the most likely tokens; high values give less likely tokens more of a chance.

## Temperature settings

- **0.0–0.3** → factual responses, coding assistance, data extraction, content moderation
- **0.4–0.7** → summarization, educational content, problem-solving, creative writing with constraints
- **0.8–1.0** → brainstorming, creative writing, marketing content, joke generation

## Key takeaways

- Temperature changes the probabilities of the outputs. It does not guarantee different outputs at high values.
- Even at 0.0 the output is not fully deterministic, so don't rely on it for identical results.

Note: Temperature is not deprecated in latest Claude models. use prompting to control Claude predictability and probabilities. 
