"use client";

// 结果区卡片：右上角「历史记录」按钮让父组件打开弹窗；
// 这张卡自己只负责把 result 画出来。
import { useEffect, useRef } from "react";
import { animate, scrambleText } from "animejs";

export default function ResultCard({ result, onOpenHistory }) {
  const cardRef = useRef(null);
  const scoreRef = useRef(null);

  const original = result
    ? result.text
    : "今天的风很轻，适合把脑海里的想法慢慢写下来。";
  const pinyin = result ? result.pinyin : "jīn tiān de fēng hěn qīng …";
  const score = result ? result.score : 0.86;
  const label = result ? result.label : "偏积极";
  const pct = Math.round(Math.max(0, Math.min(1, Number(score) || 0)) * 100);

  useEffect(() => {
    animate(cardRef.current, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 700,
      ease: "outBack",
    });
    animate(scoreRef.current, {
      innerHTML: scrambleText({ chars: "0-9" }),
      duration: 1500,
    });
  }, []);

  return (
    <article ref={cardRef} className="lab-card card">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">结果区 / RESULT</p>
          <h3>分析结果</h3>
        </div>
        <button type="button" className="ghost-button" onClick={onOpenHistory}>
          历史记录
        </button>
      </div>

      <div className="result-stack">
        <div className="result-field">
          <p className="result-field-label">原文 / ORIGINAL</p>
          <p className="result-text">{original}</p>
        </div>
        <div className="result-field">
          <p className="result-field-label">拼音 / PINYIN</p>
          <p className="result-pinyin">{pinyin}</p>
        </div>
        <div className="score-row">
          <div className="score-block">
            <small>情感分数 / SCORE</small>
            <span data-score ref={scoreRef}>{score}</span>
          </div>
          <div>
            <div className="score-label">{label}</div>
            <div className="score-bar"><i style={{ width: `${pct}%` }} /></div>
            <div className="score-scale">
              <span>消极 0</span>
              <span>中性 0.5</span>
              <span>积极 1</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
