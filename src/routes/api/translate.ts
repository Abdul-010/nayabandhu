import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";

const bodySchema = z.object({
  language: z.enum(["Kannada", "Hindi", "Tamil", "Telugu", "Malayalam"]),
  strings: z.array(z.string().max(1000)).min(1).max(80),
});

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

class TranslationArrayParser {
  private text = "";
  private cursor = 0;
  private arrayStarted = false;

  append(delta: string): string[] {
    this.text += delta;
    if (!this.arrayStarted) {
      const marker = this.text.indexOf('"translations"');
      if (marker < 0) return [];
      const start = this.text.indexOf("[", marker);
      if (start < 0) return [];
      this.cursor = start + 1;
      this.arrayStarted = true;
    }

    const values: string[] = [];
    for (;;) {
      while (/\s|,/.test(this.text.charAt(this.cursor))) this.cursor += 1;
      if (this.cursor >= this.text.length || this.text.charAt(this.cursor) !== '"') break;
      const start = this.cursor;
      this.cursor += 1;
      let escaped = false;
      let closed = false;
      while (this.cursor < this.text.length) {
        const character = this.text.charAt(this.cursor);
        if (escaped) {
          escaped = false;
          this.cursor += 1;
          continue;
        }
        if (character === "\\") {
          escaped = true;
          this.cursor += 1;
          continue;
        }
        if (character === '"') {
          this.cursor += 1;
          closed = true;
          break;
        }
        this.cursor += 1;
      }
      if (!closed) {
        this.cursor = start;
        break;
      }
      try {
        const value: unknown = JSON.parse(this.text.slice(start, this.cursor));
        if (typeof value !== "string") break;
        values.push(value);
      } catch {
        this.cursor = start;
        break;
      }
    }
    return values;
  }
}

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = bodySchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json(400, { error: "Invalid request." });
        const { language, strings } = parsed.data;
        try {
          const stream = await streamResponse({
            model: "openai/gpt-6-astra",
            reasoning: { effort: "low" },
            instructions: `Translate each website UI string into natural, simple ${language} in its native script. Preserve the order and meaning. Keep numbers, phone numbers, "Nayabandhu", and legal citations such as Article 22, BNSS, and RTI recognisable.`,
            input: JSON.stringify(strings),
            text: {
              format: {
                type: "json_schema",
                name: "translations",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    translations: {
                      type: "array",
                      items: { type: "string" },
                      minItems: strings.length,
                      maxItems: strings.length,
                    },
                  },
                  required: ["translations"],
                  additionalProperties: false,
                },
              },
            },
          });

          const encoder = new TextEncoder();
          const body = new ReadableStream<Uint8Array>({
            start(controller) {
              void (async () => {
                const parser = new TranslationArrayParser();
                let emitted = 0;
                try {
                  for await (const event of stream) {
                    if (event.type !== "response.output_text.delta") continue;
                    for (const translation of parser.append(event.delta)) {
                      if (emitted >= strings.length) break;
                      controller.enqueue(encoder.encode(`${JSON.stringify({ index: emitted, translation })}\n`));
                      emitted += 1;
                    }
                  }
                  if (emitted !== strings.length) {
                    controller.enqueue(encoder.encode(`${JSON.stringify({ error: "Translation was incomplete." })}\n`));
                  } else {
                    controller.enqueue(encoder.encode(`${JSON.stringify({ done: true })}\n`));
                  }
                } catch (error) {
                  if (error instanceof GatewayError) {
                    console.error("Translation gateway request failed", {
                      code: error.code,
                      httpStatus: error.httpStatus,
                      outcome: error.outcome,
                      ids: error.ids,
                    });
                  } else {
                    console.error("Translation stream failed.");
                  }
                  controller.enqueue(encoder.encode(`${JSON.stringify({ error: "Translation failed. Please try again." })}\n`));
                } finally {
                  controller.close();
                }
              })();
            },
          });

          return new Response(body, {
            headers: {
              "Content-Type": "application/x-ndjson; charset=utf-8",
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff",
            },
          });
        } catch (error) {
          if (error instanceof GatewayError) {
            console.error("Translation gateway request failed", {
              code: error.code,
              httpStatus: error.httpStatus,
              outcome: error.outcome,
              ids: error.ids,
            });
          } else {
            console.error("Translation request could not start.");
          }
          return json(503, { error: "Translation is temporarily unavailable." });
        }
      },
    },
  },
});
