import type { Metadata } from "next";
import Link from "next/link";
import { learningPaths } from "@/lib/content";
import { groupForThinker } from "@/lib/content/thinker-groups";
import { entryPath, KIND_LABEL } from "@/lib/kinds";

export const metadata: Metadata = { title: "研习路径" };

export default function LearnPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-xs tracking-[0.18em] text-muted-foreground">研习</p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl">五条可以走完的路径</h1>
      <p className="reading mt-4 text-lg">
        路径不是课程表。每一步都链到文库里的一条，读的时候可以顺着相关条目岔开，再回到下一步。
      </p>
      <div className="mt-10 space-y-12">
        {learningPaths.map((path) => (
          <article key={path.slug} className="border-t border-border pt-6">
            <p className="text-sm text-muted-foreground">{path.audience}</p>
            <h2 className="mt-1 font-serif text-3xl">{path.title}</h2>
            <p className="reading mt-3">{path.summary}</p>
            <ol className="mt-6 space-y-4">
              {path.steps.map((step, index) => {
                const group = step.ref.kind === "thinker" ? groupForThinker(step.ref.slug) : undefined;
                return (
                  <li key={`${path.slug}-${step.ref.slug}`} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2">
                    <span className="font-serif text-xl text-cinnabar">{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <Link href={entryPath(step.ref.kind, step.ref.slug)} className="font-serif text-xl hover:text-cinnabar">
                        {step.label}
                      </Link>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {KIND_LABEL[step.ref.kind]}
                        {group ? ` · ${group.label}` : ""}
                      </span>
                      <span className="mt-1 block text-sm leading-7 text-muted-foreground">{step.note}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </article>
        ))}
      </div>
    </div>
  );
}
