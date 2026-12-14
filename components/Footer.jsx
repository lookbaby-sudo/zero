// 全站页脚：展示工信部 ICP 备案号和公安部联网备案号。
// 号码填在 data/site.js 的 footer 里；两个都空时整块不渲染，本地开发不会看到占位符。
// 两个链接分别指向官方查询系统，公安备案号的查询链接按号码里的数字自动拼出来。
import { footer } from "../data/site.js";

export default function Footer() {
  const { icp, mps } = footer;
  if (!icp && !mps) return null;

  // 公安备案号形如「渝公网安备50000000000000号」，取数字部分作为查询参数
  const mpsCode = (mps.match(/\d+/g) || []).pop();
  const mpsHref = mpsCode
    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${mpsCode}`
    : "https://beian.mps.gov.cn/";

  return (
    <footer className="site-footer">
      {icp && (
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          {icp}
        </a>
      )}
      {mps && (
        <a href={mpsHref} target="_blank" rel="noopener noreferrer">
          {mps}
        </a>
      )}
    </footer>
  );
}
