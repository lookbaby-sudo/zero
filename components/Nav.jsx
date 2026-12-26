"use client";

// 全站顶栏：左侧品牌，右侧导航。用 usePathname 高亮当前页。
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "首页" },
    { href: "/text-lab", label: "文字实验室" },
  ];

  return (
    <header className="site-header">
      <div className="brand">
        <Link href="/" className="brand-name">陆克宝</Link>
        <span className="brand-sub">LU KEBAO · ZERO TO FULLSTACK</span>
      </div>
      <nav className="site-nav" aria-label="主导航">
        {items.map((it) => {
          const active =
            it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={"nav-link" + (active ? " on" : "")}
            >
              {it.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
