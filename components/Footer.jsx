// 全站页脚：版权 + 工信部 ICP 备案号 + 公安部联网备案号。
// 号码填在 data/site.js 的 footer 里；哪个为空就不显示哪个链接。
import { footer } from "../data/site.js";

export default function Footer() {
  const { icp, mps } = footer;

  // 公安备案号形如「皖公网安备34152302000360号」，取数字部分作为查询参数
  const mpsCode = (mps.match(/\d+/g) || []).pop();
  const mpsHref = mpsCode
    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${mpsCode}`
    : "https://beian.mps.gov.cn/";

  return (
    <footer className="site-footer">
      <span>© 2026 陆克宝</span>
      {(icp || mps) && (
        <span className="site-footer-links">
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
        </span>
      )}
    </footer>
  );
}
