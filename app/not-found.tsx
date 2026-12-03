import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl">没有这一页</h1>
      <p className="mt-4 text-muted-foreground">地址可能写错了。可以从概论回到目录。</p>
      <Link href="/" className="mt-6 inline-block text-cinnabar">
        回到概论
      </Link>
    </div>
  );
}
