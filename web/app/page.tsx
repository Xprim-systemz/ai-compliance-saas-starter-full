import Link from 'next/link';
export default function Home(){
  return (
    <div style={{ paddingTop: 16 }}>
      <p>Be AI‑Act & GDPR‑ready in minutes. Start with a baseline assessment.</p>
      <p style={{ marginTop: 16 }}><Link href="/dashboard">Go to Dashboard →</Link></p>
      <p style={{ marginTop: 24, fontSize: 12, opacity: 0.7 }}>Guidance tool, not legal advice.</p>
    </div>
  );
}
