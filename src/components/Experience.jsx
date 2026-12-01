import './Section.css';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-head">
        <div className="section-title">Field Experience</div>
      </div>
      
      <div className="experience-item">
        <div className="exp-meta">
          <span className="exp-date">Sep 2026 — Present</span>
          <span className="exp-role">Technical Head, Cyber Security Club, Nirma University</span>
        </div>
        <p className="exp-desc">
          Lead the club's technical programming. Delivered live attack demonstrations at HackVerse (Episode 3), making complex offensive-security concepts approachable for fellow students.
        </p>
      </div>

      <div className="experience-item">
        <div className="exp-meta">
          <span className="exp-date">Jan 2026</span>
          <span className="exp-role">Vulnerability Disclosure Researcher, HackWithIndiaa (Certified VDP)</span>
        </div>
        <p className="exp-desc">
          Reported two valid vulnerabilities (rated P2 and P3) through HackWithIndiaa's certified VDP, with formal reports covering reproduction steps, CVSS-based risk assessment and remediation recommendations.
        </p>
      </div>

      <div className="experience-item">
        <div className="exp-meta">
          <span className="exp-date">Sep 2025 — May 2026</span>
          <span className="exp-role">Technical Team Member, GDG on Campus, Nirma University</span>
        </div>
        <p className="exp-desc">
          Contributed to technical workshops, developer events and knowledge-sharing sessions; drafted partnership proposals and managed sponsor outreach.
        </p>
      </div>
    </section>
  );
}
