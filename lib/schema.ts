import { z } from "zod";
import { readingHref, type Entry, type Kind } from "./types";

const optionalHttpsUrl = z.preprocess((value) => {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}, z.string().refine((value) => readingHref(value) !== null, "链接必须是 https 地址").optional());

const readingSchema = z.object({
  title: z.string().trim().min(1),
  author: z.string().trim().optional(),
  year: z
    .union([z.string(), z.number()])
    .optional()
    .transform((value) => (value === undefined ? undefined : String(value).trim())),
  note: z.string().trim().optional(),
  url: optionalHttpsUrl,
});

const linkSchema = z.object({
  kind: z.enum(["method", "thinker", "theory"]),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});

const slugSchema = z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug 只能使用小写英文、数字和连字符");

const shared = {
  slug: slugSchema,
  summary: z.string().trim().min(30, "摘要至少写完整的一两句"),
  aliases: z.array(z.string().trim().min(1)).default([]),
  tags: z.array(z.string().trim().min(1)).default([]),
  related: z.array(linkSchema).default([]),
  furtherReading: z.array(readingSchema).default([]),
  pitfalls: z.array(z.string().trim().min(1)).default([]),
};

const point = z.object({
  title: z.string().trim().min(1),
  detail: z.string().trim().min(12),
});

export const methodSchema = z.object({
  kind: z.literal("method"),
  title: z.string().trim().min(1),
  level: z.enum(["入门", "进阶"]),
  definition: z.string().trim().min(30),
  whenToUse: z.array(z.string().trim().min(4)).min(2),
  steps: z.array(point).min(3),
  strengths: z.array(z.string().trim().min(4)).min(2),
  limits: z.array(z.string().trim().min(4)).min(2),
  examples: z.array(point).min(1),
  ...shared,
});

export const thinkerSchema = z.object({
  kind: z.literal("thinker"),
  name: z.string().trim().min(1),
  originalName: z.string().trim().min(1),
  years: z.string().trim().min(1),
  region: z.string().trim().min(1),
  oneLiner: z.string().trim().min(8),
  biography: z.string().trim().min(40),
  ideas: z.array(point).min(3),
  works: z.array(readingSchema).min(2),
  influence: z.string().trim().min(30),
  ...shared,
});

export const theorySchema = z.object({
  kind: z.literal("theory"),
  title: z.string().trim().min(1),
  claims: z.array(z.string().trim().min(8)).min(2),
  context: z.string().trim().min(40),
  concepts: z.array(point).min(3),
  critiques: z.array(z.string().trim().min(8)).min(2),
  ...shared,
});

export const entrySchema = z.discriminatedUnion("kind", [
  methodSchema,
  thinkerSchema,
  theorySchema,
]);

export function issuesOf(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const path = issue.path.length ? issue.path.join(".") : "条目";
    return `${path}：${issue.message}`;
  });
}

export function parseEntry(input: unknown): { entry: Entry | null; issues: string[] } {
  const parsed = entrySchema.safeParse(input);
  if (!parsed.success) return { entry: null, issues: issuesOf(parsed.error) };
  return { entry: parsed.data as Entry, issues: [] };
}

export function lockKindAndSlug(entry: Entry, kind: Kind, slug: string): Entry {
  return { ...entry, kind, slug } as Entry;
}
