import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { deleteBook } from '../api/books'
import './BookCard.css'

function BookCard({ book, onDeleted }) {
  const { user } = useAuth()

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${book.title}"?`)) return
    try {
      await deleteBook(book.id)
      if (onDeleted) onDeleted(book.id)
    } catch {
      alert('Failed to delete book.')
    }
  }

  return (
    <div className="book-card">
      <div className="book-cover">
        <img
          src={book.cover || 'https://via.placeholder.com/160x220?text=No+Cover'}
          alt={book.title}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/160x220?text=No+Cover' }}
        />
        <span className="book-genre">{book.genre}</span>
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <p className="book-year">{book.year}</p>
        <p className="book-desc">{book.description}</p>
        <div className="book-footer">
          <span className="book-price">${book.price}</span>
          {user && (
            <div className="book-actions">
              <Link to={`/books/edit/${book.id}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                Edit
              </Link>
              <button className="btn btn-danger" style={{ fontSize: '0.8rem', padding: '6px 12px' }} onClick={handleDelete}>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookCard
