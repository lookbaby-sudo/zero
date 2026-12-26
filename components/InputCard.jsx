"use client";

// 文字实验室的输入区卡片：把文字 POST 给 /api/analyze，结果通过 onResult 交给父组件。
import { useState } from "react";
const API = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function InputCard({ onResult }) {
  const [text, setText] = useState("今天的风很轻，适合把脑海里的想法慢慢写下来。");
  const [error, setError] = useState("");

  async function handleAnalyze() {
    setError("");

    try {
      const res = await fetch(`${API}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        credentials: "include",   // 跨源也要带上 session_id 这张 cookie，否则每次都是新访客
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.detail || `分析失败：${res.status}`);
      }

      onResult(await res.json());
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <article className="lab-card card">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">输入区 / INPUT</p>
          <h3>贴一段中文</h3>
        </div>
      </div>
      <form className="lab-form" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="text-input" className="sr-only">文本内容</label>
        <textarea
          id="text-input"
          rows="8"
          placeholder="例如：生活没有标准答案，但每一天都值得认真感受。"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p className="lab-count">已输入 {text.length} 字</p>
        {error && <p className="lab-error">{error}</p>}
        <button className="primary-button" type="button" onClick={handleAnalyze}>
          开始分析 <span className="arrow">→</span>
        </button>
      </form>
    </article>
  );
}
