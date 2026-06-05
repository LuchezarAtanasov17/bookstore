import { useState, useMemo } from 'react'
import { useBooks } from '../hooks/useBooks'
import BookCard from '../components/BookCard'
import './Books.css'

function Books() {
  const { books, loading, error, refetch } = useBooks()
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')

  const genres = useMemo(() => {
    const all = books.map((b) => b.genre)
    return ['All', ...new Set(all)]
  }, [books])

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const matchGenre = genre === 'All' || b.genre === genre
      const matchSearch =
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      return matchGenre && matchSearch
    })
  }, [books, genre, search])

  const handleDeleted = (id) => {
    refetch()
  }

  return (
    <div className="books-page">
      <div className="container">
        <div className="books-header">
          <div>
            <h1>Book Catalog</h1>
            <p className="books-count">{filtered.length} book{filtered.length !== 1 ? 's' : ''} found</p>
          </div>

          <div className="books-controls">
            <input
              type="text"
              className="search-input"
              placeholder="Search by title or author…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="genre-filter">
          {genres.map((g) => (
            <button
              key={g}
              className={`genre-btn ${genre === g ? 'active' : ''}`}
              onClick={() => setGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>

        {loading && <div className="spinner" />}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="no-results">
            <p>No books match your search.</p>
          </div>
        )}
        {!loading && !error && filtered.length > 0 && (
          <div className="books-grid">
            {filtered.map((book) => (
              <BookCard key={book.id} book={book} onDeleted={handleDeleted} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Books
