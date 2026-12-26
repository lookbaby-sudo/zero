// app/layout.jsx 是 Next.js 的"全站外壳"——所有页面都套在它里面。
// 顶栏 Nav 和页脚 Footer 都放在这里，全站共用。

import "../css/reset.css";
import "../css/variables.css";
import "../css/layout.css";
import "../css/hero.css";
import "../css/nav.css";
import "../css/cards.css";
import "../css/lab.css";
import "../css/responsive.css";

import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";

export const metadata = {
  title: "陆克宝 · 文字实验室",
  description: "个人主页 + 文字实验室",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="app-shell">
          <div className="page-shell">
            <Nav />
            <main className="page-content">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
