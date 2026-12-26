// 页面顶部的大标题 + 副标题。
// variant="home" 时右侧是竖排文字；variant="lab" 时右侧是等宽小标签。
export default function PageHeading({ eyebrow, title, subtitle, aside, stamp, variant = "home" }) {
  return (
    <div className={"page-heading page-heading-" + variant}>
      <div className="heading-main">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="hero-display">
          {title}
          {stamp && (
            <span className="stamp">
              {stamp.length === 4 ? (
                <>
                  {stamp.slice(0, 2)}
                  <br />
                  {stamp.slice(2)}
                </>
              ) : (
                stamp
              )}
            </span>
          )}
        </h1>
        <p className="hero-subtitle">{subtitle}</p>
      </div>
      {aside &&
        (variant === "home" ? (
          <div className="hero-aside">{aside}</div>
        ) : (
          <div className="hero-aside-mono">{aside}</div>
        ))}
    </div>
  );
}
