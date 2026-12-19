import './Section.css';
import './Exhibits.css';

const writeups = [
  {
    title: "HackSmarter: GitOops",
    hook: "Public Terraform state to root: a leaked SSH key and an Atlantis bot that applies any pull request.",
    tags: "Terraform state · Gitea · Atlantis · Cloud misconfig",
    link: "/writeups/gitoops/",
  },
  {
    title: "TryHackMe: Attacktive Directory",
    hook: "Full AD chain from Kerberos enumeration to DCSync and Pass-the-Hash.",
    tags: "AS-REP Roasting · DCSync · Pass-the-Hash",
    link: "/writeups/attacktive-directory/",
  },
  {
    title: "HackSmarter: ShadowGate",
    hook: "Two rockyou passwords, then the domain controller is coerced into vouching for me to its own certificate authority.",
    tags: "AS-REP · Targeted Kerberoast · ADCS ESC8 · PetitPotam",
    link: "/writeups/shadowgate/",
  },
  {
    title: "HackSmarter: New Hire",
    hook: "An onboarding password on a guest share, a KeePass file on the IT share, and a SQL grant that runs commands as the admin.",
    tags: "Password spray · KeePass · Chisel · MSSQL impersonation",
    link: "/writeups/new-hire/",
  },
  {
    title: "HackSmarter: Edge",
    hook: "A relay of credentials, not an exploit: browser memory, a kiosk escape and a PuTTY config end in local admin.",
    tags: "Edge memory · Kiosk escape · Credential reuse",
    link: "/writeups/edge/",
  },
  {
    title: "HackSmarter: Arasaka",
    hook: "Four-hop AD compromise: two ACL edges and a Kerberoast lead to the only account allowed to abuse an ESC1 template.",
    tags: "Kerberoasting · ACL abuse · ADCS ESC1",
    link: "/writeups/arasaka/",
  },
  {
    title: "HackSmarter: MartiniAD",
    hook: "Three hops from a null SMB session to a full NTDS dump: a leaked note, Kerberoasting and password reuse.",
    tags: "Kerberoasting · Password reuse · NTDS",
    link: "/writeups/martiniad/",
  },
  {
    title: "HackSmarter: Kitsune",
    hook: "Six-hop AD compromise from an anonymous guest to Domain Admin.",
    tags: "ADCS ESC13 · DPAPI · gMSA · Backup Operators",
    link: "/writeups/kitsune/",
  },
  {
    title: "TryHackMe: Grep",
    hook: "OSINT to web foothold: a leaked API key, then a JPEG/PHP polyglot past the upload filter.",
    tags: "OSINT · File upload bypass · Burp Suite",
    link: "/writeups/grep/",
  },
];

export default function WriteUps() {
  return (
    <section id="writeups" className="section">
      <div className="section-head">
        <div className="section-title">Case Files — Write-Ups</div>
        <div className="section-count">{String(writeups.length).padStart(2, '0')} on file · hardest to easiest, newest first</div>
      </div>

      <div className="row-list">
        {writeups.map((wu, i) => (
          <a href={wu.link} className="row" key={wu.title}>
            <span className="row-num">Case {String(i + 1).padStart(2, '0')}</span>
            <span className="row-main">
              <span className="row-title">{wu.title}</span>
              <span className="row-hook">{wu.hook}</span>
            </span>
            <span className="row-tags">{wu.tags}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
