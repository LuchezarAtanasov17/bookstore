import axios from 'axios'

const BASE_URL = 'http://localhost:3001'

const api = axios.create({ baseURL: BASE_URL })

export const getUsers = () => api.get('/users')

export const createUser = (userData) => api.post('/users', userData)

export const getBooks = () => api.get('/books')

export const getBook = (id) => api.get(`/books/${id}`)

export const createBook = (bookData) => api.post('/books', bookData)

export const updateBook = (id, bookData) => api.put(`/books/${id}`, bookData)

export const deleteBook = (id) => api.delete(`/books/${id}`)
