"use client";

// 个人主页：先用 site.js 的 home 打底，再 GET /api/profile 覆盖。
// 请求失败就保持打底数据、把错误打到控制台，页面不至于崩。
import { useEffect, useState } from "react";
import Link from "next/link";
import PageHeading from "./PageHeading.jsx";
import AnimatedCardGrid from "./AnimatedCardGrid.jsx";
import { home } from "../data/site.js";
const API = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function HomeView() {
  const [data, setData] = useState(home);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch(`${API}/api/profile`);
        if (!res.ok) {
          throw new Error(`主页数据加载失败：${res.status}`);
        }
        setData(await res.json());
      } catch (error) {
        console.error(error);
      }
    }

    loadProfile();
  }, []);

  return (
    <AnimatedCardGrid className="page-grid">
      <section className="hero home-hero">
        <PageHeading
          eyebrow="PORTFOLIO — 2026"
          title={data.heroTitle}
          subtitle={data.heroSubtitle}
          aside="项目 · 创意 · 灵感 · 心得"
          stamp="零到全栈"
        />
      </section>

      <section className="work-band card">
        <div className="work-index">01 / {data.featuredWork.kicker}</div>
        <div>
          <p className="section-kicker">FEATURED WORK</p>
          <p className="work-title">{data.featuredWork.title}</p>
          <p className="work-copy">{data.featuredWork.copy}</p>
        </div>
        <Link className="featured-link" href="/text-lab">
          <span>{data.featuredWork.linkLabel}</span>
          <span className="arrow">→</span>
        </Link>
      </section>

      <section className="identity-band card">
        <div>
          <p className="identity-label">座右铭 / MOTTO</p>
          <p className="identity-quote">{data.identity.motto}</p>
        </div>
        <div>
          <p className="identity-label">正在学习 / LEARNING</p>
          <p className="identity-value">{data.identity.learning}</p>
        </div>
      </section>
    </AnimatedCardGrid>
  );
}
