import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

export default function Navbar() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
  }

  return (
    <nav className="bg-white/80 backdrop-blur sticky top-0 z-50 border-b border-gray-200">
      <div className="container py-3 flex items-center justify-between">
        <Link to="/" className="font-extrabold text-xl">
          <span className="text-primary">Hijab</span>Gallery
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <a className="btn-ghost" href="/add">Add Style</a>
              <span className="hidden sm:inline text-sm text-gray-600">{user.email}</span>
              <button className="btn-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn-ghost" to="/login">Login</Link>
              <Link className="btn-primary" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
