import './Proof.css';

const proof = [
  { value: "#125", label: "AWS Skills to Job CTF", sub: "global · 35th regional" },
  { value: "1st Runner-Up", label: "Adani Mindstorm 2026", sub: "Maaya Jaal · state-level OT CTF" },
  { value: "1st Prize", label: "Hack Days Ahmedabad", sub: "IEEE CS Nirma × MLH · 2026" },
  { value: "Top 3%", label: "TryHackMe", sub: "Jr. Pentester path · 14 badges" },
];

export default function Proof() {
  return (
    <section id="proof" className="proof">
      {proof.map((p) => (
        <div className="proof-item" key={p.label}>
          <div className="proof-value">{p.value}</div>
          <div className="proof-label">{p.label}</div>
          <div className="proof-sub">{p.sub}</div>
        </div>
      ))}
    </section>
  );
}
