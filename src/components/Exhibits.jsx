import "./Section.css";
import "./Exhibits.css";

const featured = [
  {
    title: "L.E.A.P. — Linux Enumeration & Persistence Framework",
    stamp: "Public",
    desc: "Modular, stealthy Bash framework for post-exploitation enumeration, privesc vectoring, container escape detection and C2 exfiltration. Six modules from recon to cleanup.",
    stack: "Bash · v1.1.0",
    link: "https://github.com/bhattmanthan/LEAP",
  },
  {
    title: "ExpenseFlow",
    stamp: "Tested",
    desc: "Intentionally vulnerable web app covering several OWASP Top 10 categories, chained into malware analysis and C2 traffic capture.",
    stack: "Node.js · Express · PostgreSQL · Docker",
    link: "https://github.com/bhattmanthan/expenseflow",
  },
];

const others = [
  {
    title: "Sentinel OSS",
    stamp: "1st Prize",
    hook: "Open-source supply-chain early-warning platform, built with a team at Hack Days Ahmedabad 2026.",
    stack: "Team · IEEE CS × MLH",
  },
  {
    title: "resolve-prep",
    stamp: "Public",
    hook: "Finds clips DaVinci Resolve Free on Linux can't decode and transcodes only those to DNxHR.",
    stack: "Bash · FFmpeg",
    link: "https://github.com/bhattmanthan/resolve-prep",
  },
  {
    title: "SecTube",
    stamp: "Public",
    hook: "Security learning resources ranked by real Hacker News and Stack Exchange mentions.",
    stack: "JS · Python",
    link: "https://github.com/bhattmanthan/SecTube",
  },
  {
    title: "Homelab Dashboard",
    stamp: "Redacted",
    hook: "Self-hosted SOC dashboard for a vulnerable-app fleet and C2 session history.",
    stack: "Vue.js · Express · MongoDB",
  },
];

const wrap = (item, className, children) =>
  item.link ? (
    <a href={item.link} target="_blank" rel="noopener noreferrer" className={`${className} is-link`} key={item.title}>
      {children}
    </a>
  ) : (
    <div className={className} key={item.title}>{children}</div>
  );

export default function Exhibits() {
  return (
    <section id="exhibits" className="section">
      <div className="section-head">
        <div className="section-title">Exhibits — Projects</div>
        <div className="section-count">{String(featured.length + others.length).padStart(2, "0")} on file</div>
      </div>

      <div className="exhibits-grid">
        {featured.map((ex) =>
          wrap(ex, "exhibit", (
            <>
              <span className="stamp-mark">{ex.stamp}</span>
              <h3>{ex.title}</h3>
              <p>{ex.desc}</p>
              <div className="stack">{ex.stack}</div>
            </>
          ))
        )}
      </div>

      <div className="row-list row-list-sub">
        {others.map((ex) =>
          wrap(ex, "row", (
            <>
              <span className="row-num">{ex.stamp}</span>
              <span className="row-main">
                <span className="row-title">{ex.title}</span>
                <span className="row-hook">{ex.hook}</span>
              </span>
              <span className="row-tags">{ex.stack}</span>
            </>
          ))
        )}
      </div>
    </section>
  );
}
