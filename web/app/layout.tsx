export const metadata = { title: 'AI Compliance SaaS', description: 'GDPR & EU AI Act baseline self-assessment' };

export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <main style={{ maxWidth: 1000, margin: '0 auto', padding: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 600 }}>AI Compliance SaaS</h1>
          {children}
        </main>
      </body>
    </html>
  )
}
