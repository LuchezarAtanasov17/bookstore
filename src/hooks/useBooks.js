import { useState, useEffect } from 'react'
import { getBooks } from '../api/books'

export function useBooks() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchBooks = async () => {
    try {
      setLoading(true)
      const response = await getBooks()
      setBooks(response.data)
    } catch (err) {
      setError('Failed to load books. Is json-server running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  return { books, loading, error, refetch: fetchBooks }
}
