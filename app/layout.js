export const metadata = {
  title: 'WEXA AI - DevOps Assessment',
  description: 'Containerized Next.js application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
