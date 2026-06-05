import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBook, createBook, updateBook } from '../api/books'
import './BookForm.css'

const GENRES = ['Technology', 'Science Fiction', 'Fantasy', 'Dystopia', 'Classic', 'History', 'Biography', 'Mystery', 'Romance', 'Other']

const emptyForm = {
  title: '',
  author: '',
  genre: 'Technology',
  price: '',
  year: '',
  description: '',
  cover: '',
}

function BookForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isEdit) return
    const load = async () => {
      try {
        setLoading(true)
        const res = await getBook(id)
        setForm(res.data)
      } catch {
        setError('Failed to load book data.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, isEdit])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const validate = () => {
    if (!form.title.trim()) return 'Title is required.'
    if (!form.author.trim()) return 'Author is required.'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) return 'Enter a valid price.'
    if (!form.year || isNaN(form.year)) return 'Enter a valid year.'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }

    try {
      setLoading(true)
      const payload = { ...form, price: parseFloat(form.price), year: parseInt(form.year) }

      if (isEdit) {
        await updateBook(id, payload)
        setSuccess('Book updated successfully!')
      } else {
        await createBook(payload)
        setSuccess('Book added successfully!')
      }

      setTimeout(() => navigate('/books'), 1200)
    } catch {
      setError('Failed to save. Is json-server running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-page">
      <div className="container">
        <div className="form-card">
          <h1>{isEdit ? 'Edit Book' : 'Add New Book'}</h1>
          <p className="form-subtitle">
            {isEdit ? 'Update the book information below.' : 'Fill in the details to add a new book to the catalog.'}
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {loading && !success ? (
            <div className="spinner" />
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Title *</label>
                  <input id="title" name="title" placeholder="Book title" value={form.title} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="author">Author *</label>
                  <input id="author" name="author" placeholder="Author name" value={form.author} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="genre">Genre</label>
                  <select id="genre" name="genre" value={form.genre} onChange={handleChange}>
                    {GENRES.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="year">Year *</label>
                  <input id="year" name="year" placeholder="e.g. 2023" value={form.year} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="price">Price ($) *</label>
                  <input id="price" name="price" placeholder="e.g. 19.99" value={form.price} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cover">Cover Image URL</label>
                <input id="cover" name="cover" placeholder="https://…" value={form.cover} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea id="description" name="description" placeholder="Short book description…" value={form.description} onChange={handleChange} />
              </div>

              <div className="form-buttons">
                <button type="button" className="btn btn-outline" onClick={() => navigate('/books')}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Saving…' : isEdit ? 'Update Book' : 'Add Book'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookForm
