"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl">这一页没有展开</h1>
      <p className="mt-4 text-muted-foreground">可以再试一次。如果是刚写入的本机修订，也可以先回到目录。</p>
      <button type="button" className="mt-6 text-cinnabar" onClick={() => reset()}>
        重试
      </button>
    </div>
  );
}
