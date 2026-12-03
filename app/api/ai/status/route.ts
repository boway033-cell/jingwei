import { connection } from "next/server";

export async function GET() {
  await connection();
  return Response.json({
    envConfigured: Boolean(process.env.OPENAI_API_KEY),
    envModel: process.env.OPENAI_MODEL || null,
    envBaseUrl: process.env.OPENAI_BASE_URL || null,
    envEmbeddingModel: process.env.OPENAI_EMBEDDING_MODEL || null,
  });
}
