import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBooks } from '../hooks/useBooks'
import BookCard from '../components/BookCard'
import './Home.css'

function Home() {
  const { user } = useAuth()
  const { books, loading, error } = useBooks()

  const featured = books.slice(0, 3)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">Your Literary Universe</p>
          <h1 className="hero-title">
            Discover Your <br />
            <em>Next Great Read</em>
          </h1>
          <p className="hero-subtitle">
            Browse our curated collection of books across all genres.
            {user ? ' Manage the catalog with your admin account.' : ' Log in to manage the catalog.'}
          </p>
          <div className="hero-actions">
            <Link to="/books" className="btn btn-primary">Browse All Books</Link>
            {!user && <Link to="/register" className="btn btn-outline">Create Account</Link>}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Books</h2>
            <Link to="/books" className="see-all">See all →</Link>
          </div>

          {loading && <div className="spinner" />}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && (
            <div className="books-grid">
              {featured.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home
