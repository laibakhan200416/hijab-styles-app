import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import StyleDetail from './pages/StyleDetail'
import AddStyle from './pages/AddStyle'
import useAuth from './hooks/useAuth'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="container py-10">Loading…</div>
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/style/:id" element={<StyleDetail />} />
          <Route path="/add" element={<Protected><AddStyle /></Protected>} />
        </Routes>
      </div>
    </div>
  )
}
