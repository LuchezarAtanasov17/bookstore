# 📚 BookStore App

A React web application for managing and browsing a book catalog.

## Tech Stack

- **React 18** — UI library
- **React Router v6** — client-side routing
- **Axios** — REST API calls
- **JSON Server** — mock backend (replaces a real database)
- **Vite** — build tool

## Features

- User registration and login (authentication)
- Protected routes (only logged-in users can add/edit books)
- Navigation bar with dynamic links based on auth state
- Browse all books with genre filtering
- Add and edit books (admin)
- Data fetched via REST API from `json-server`

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the app (both Vite dev server + JSON Server)

```bash
npm start
```

- React app: http://localhost:5173  
- JSON Server API: http://localhost:3001

### Or run them separately

```bash
npm run dev      # React app
npm run server   # JSON Server
```

## Project Structure

```
src/
├── api/          # Axios API helpers
├── components/   # Reusable UI components (Navbar, BookCard, ProtectedRoute)
├── context/      # AuthContext (global auth state)
├── hooks/        # Custom hooks
├── pages/        # Route-level pages
└── main.jsx      # Entry point
```

## Default Test User

- **Email:** admin@books.com  
- **Password:** admin123
