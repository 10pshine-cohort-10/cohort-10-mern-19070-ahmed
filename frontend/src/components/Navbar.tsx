import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <nav>
      <h2>Notes App</h2>

      <div>
        <Link to="/dashboard">Dashboard</Link>
        {' | '}
        <Link to="/profile">Profile</Link>
        {' | '}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}

export default Navbar
