import { SEED_VERSION } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:px-6">
        <p>
          经纬是教学用的入门文库，种子版本 {SEED_VERSION}。条目根据经典著作和通行研究传统整理，用来定位问题，不能代替原书。模型草稿在你确认前不会写入；确认后的修订只留在这台浏览器。
        </p>
        <p>引用、开题和答辩前，请核对原著版本与页码。</p>
      </div>
    </footer>
  );
}
