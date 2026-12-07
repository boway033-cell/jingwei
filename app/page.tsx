import Link from "next/link";
import { featuredRefs, learningPaths, methods, theories, thinkers } from "@/lib/content";
import { getSeed } from "@/lib/content";
import { groupForThinker } from "@/lib/content/thinker-groups";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import { entryTitle } from "@/lib/types";
import { LocalRevisionNote } from "@/components/local-revision-note";

const doors = [
  {
    href: "/methods",
    index: "壹",
    title: "研究方法",
    count: `${methods.length} 条`,
    text: "问卷、访谈、民族志、历史比较、网络和制图。先问证据能承担什么，再选做法。",
  },
  {
    href: "/thinkers",
    index: "贰",
    title: "人物",
    count: `${thinkers.length} 人`,
    text: "按中国、古典、现代、后现代四组查阅。写观点和误读，不写名人年表。",
  },
  {
    href: "/theories",
    index: "叁",
    title: "理论",
    count: `${theories.length} 条`,
    text: "冲突、功能、互动、实践、风险与交叉性。每条都附批评，并链回人和方法。",
  },
];

export default function HomePage() {
  const featured = featuredRefs
    .map((ref) => getSeed(ref.kind, ref.slug))
    .filter((entry) => entry !== undefined);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-xs tracking-[0.22em] text-cinnabar">概论</p>
      <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
        一本可以来回翻查的社会学文库
      </h1>
      <p className="reading mt-6 max-w-3xl text-lg">
        经纬把研究方法、人物观点和理论放在同一套交叉索引里。没有密钥也能读完、也能做词条检索。若你把自己的 OpenAI 兼容接口接上，还可以对着文库提问，或让模型起草修订——草稿要你确认，才会留在这台浏览器。
      </p>
      <LocalRevisionNote />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {doors.map((door) => (
          <Link key={door.href} href={door.href} className="border border-border bg-card p-5 hover:border-cinnabar/40">
            <span className="font-serif text-sm text-cinnabar">{door.index}</span>
            <span className="mt-3 block font-serif text-3xl">{door.title}</span>
            <span className="mt-1 block text-xs tracking-wide text-muted-foreground">{door.count}</span>
            <span className="mt-4 block text-sm leading-7 text-muted-foreground">{door.text}</span>
          </Link>
        ))}
      </div>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl">五条研习路径</h2>
          <Link href="/learn" className="text-sm text-cinnabar">
            全部路径
          </Link>
        </div>
        <ol className="mt-6 divide-y divide-border border-y border-border">
          {learningPaths.map((path, index) => (
            <li key={path.slug} className="grid gap-2 py-4 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="font-serif text-xl text-cinnabar">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <Link href="/learn" className="font-serif text-2xl hover:text-cinnabar">
                  {path.title}
                </Link>
                <span className="mt-1 block text-sm text-muted-foreground">{path.audience}</span>
                <span className="mt-2 block max-w-3xl text-sm leading-7">{path.summary}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl">可以从这里读起</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {featured.map((entry) => {
            const group = entry.kind === "thinker" ? groupForThinker(entry.slug) : undefined;
            return (
              <Link key={`${entry.kind}:${entry.slug}`} href={entryPath(entry.kind, entry.slug)} className="border border-border bg-card p-5">
                <span className="text-xs tracking-wide text-muted-foreground">
                  {KIND_LABEL[entry.kind]}
                  {group ? ` · ${group.label}` : ""}
                </span>
                <span className="mt-2 block font-serif text-2xl">{entryTitle(entry)}</span>
                <span className="mt-3 block text-sm leading-7 text-muted-foreground">{entry.summary}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl">不接模型时</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            目录、条目、交叉链接和词条检索都在浏览器里完成。检索至少输入两个字，人名、书里的概念和方法名都可以，例如「差序格局」「Weber」「地图绘制」。
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl">接上模型之后</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            在设置里填写兼容 Chat Completions 的地址、模型名和密钥。问答会引用文库条目，并标明超出文库的部分。修订先给预览，确认后才写入本机。语义索引是可选项。
          </p>
          <Link href="/settings" className="mt-3 inline-block text-sm text-cinnabar">
            打开设置
          </Link>
        </div>
      </section>
    </div>
  );
}
