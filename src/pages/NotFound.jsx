import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '120px 24px' }}>
      <p style={{ fontSize: '5rem', marginBottom: 16 }}>📚</p>
      <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '3rem', marginBottom: 12 }}>404</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '1.1rem' }}>
        This page seems to have wandered off the shelf.
      </p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  )
}

export default NotFound
