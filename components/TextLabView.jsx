"use client";

// 文字实验室页：结果 state 提到这里，InputCard 发请求、ResultCard 展示；
// 历史记录放在弹窗里，点开的那一刻才去请求 /api/history。
import { useState } from "react";
import PageHeading from "./PageHeading.jsx";
import AnimatedCardGrid from "./AnimatedCardGrid.jsx";
import InputCard from "./InputCard.jsx";
import ResultCard from "./ResultCard.jsx";
import HistoryModal from "./HistoryModal.jsx";
import { textLab } from "../data/site.js";

const API = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function TextLabView() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyOpen, setHistoryOpen] = useState(false);

  async function openHistory() {
    setHistoryOpen(true);
    try {
      const res = await fetch(`${API}/api/history`, { credentials: "include" });
      setHistory(await res.json());
    } catch {
      // 后端没起来时不让页面崩掉，弹窗显示"还没有记录"
    }
  }

  return (
    <AnimatedCardGrid className="page-grid">
      <section className="hero lab-hero">
        <PageHeading
          variant="lab"
          eyebrow="TOOL — 01"
          title={textLab.heroTitle}
          subtitle={textLab.heroSubtitle}
          aside="ANALYZE / REMEMBER"
        />
      </section>

      <section className="lab-grid">
        <InputCard onResult={setResult} />
        <ResultCard result={result} onOpenHistory={openHistory} />
      </section>

      <HistoryModal
        open={historyOpen}
        items={history}
        onClose={() => setHistoryOpen(false)}
      />
    </AnimatedCardGrid>
  );
}
