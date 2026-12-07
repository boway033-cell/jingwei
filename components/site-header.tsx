"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// h-9 is 2.25rem including the 1px border. text-sm/text-base set a line-height
// that matches the CJK font box, and the input clips overflow, so the bottoms
// of Chinese glyphs get shaved. Fill the content box instead; the extra
// half-leading keeps the text vertically centered without growing the field.
const headerSearchInputClass = "h-9 bg-card py-0 pl-8 leading-[calc(var(--spacing)*9-2px)]";

const NAV = [
  { href: "/", label: "概论" },
  { href: "/methods", label: "方法" },
  { href: "/thinkers", label: "人物" },
  { href: "/theories", label: "理论" },
  { href: "/learn", label: "研习" },
  { href: "/search", label: "检索" },
  { href: "/ask", label: "问答" },
];

function active(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-4 py-3">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className="flex h-11 w-11 flex-col items-center justify-center border-2 border-cinnabar font-serif text-[13px] leading-none text-cinnabar">
              <span>经</span>
              <span>纬</span>
            </span>
            <span>
              <span className="block font-serif text-xl leading-none tracking-wide text-foreground">经纬</span>
              <span className="mt-1 block text-[11px] tracking-[0.18em] text-muted-foreground">社会学研习文库</span>
            </span>
          </Link>
          <form action="/search" className="ml-auto hidden min-w-0 flex-1 items-center gap-2 md:flex md:max-w-sm">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                name="q"
                aria-label="检索文库"
                placeholder="检索概念、人名或方法"
                className={headerSearchInputClass}
              />
            </div>
          </form>
          <Link
            href="/settings"
            className={cn(
              "ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm md:ml-0",
              active(pathname, "/settings") ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Settings className="size-4" />
            设置
          </Link>
        </div>
        <form action="/search" className="pb-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input name="q" aria-label="检索文库" placeholder="检索概念、人名或方法" className={headerSearchInputClass} />
          </div>
        </form>
        <nav className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-2 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5",
                active(pathname, item.href)
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="double-rule mb-2" />
      </div>
    </header>
  );
}
