import { mistral } from "@ai-sdk/mistral";
import { convertToModelMessages, streamText, UIMessage } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: mistral("mistral-large-latest"),
    system: "You are a helpful assistant powered by Mistral.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
