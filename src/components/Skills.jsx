import './Section.css';
import './Skills.css';

const rows = [
  { name: "Offense", items: "Active Directory (Kerberos, ADCS, DCSync) · Web App Security (OWASP Top 10) · Linux Privilege Escalation · Post-Exploitation · Container Security · Network Enumeration · Vulnerability Assessment & Reporting (CVSS)" },
  { name: "Tools", items: "Burp Suite · Nmap · Metasploit · BloodHound · Hydra · searchsploit · ffuf · Gobuster · Wireshark · Netcat · Sliver C2 · Wazuh" },
  { name: "Build", items: "Python · Bash · C/C++ · Git · Docker · Linux · Tailscale" },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <div className="section-title">Arsenal — Skills</div>
      </div>

      <div className="skills-grid">
        {rows.map((r) => (
          <div className="skill-category" key={r.name}>
            <div className="skill-name">{r.name}</div>
            <div className="skill-items">{r.items}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
