export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>WEXA AI - DevOps Assessment</h1>
      <p>Welcome to the containerized Next.js application!</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5', border: '1px solid #ddd' }}>
        <h2>Application Status: <span style={{ color: 'green' }}>✅ Running</span></h2>
        <p>This application is containerized with Docker and deployed on Kubernetes.</p>
      </div>
    </main>
  )
}
