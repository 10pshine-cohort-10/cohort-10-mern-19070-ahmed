import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Profile() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <div>
      <Navbar />
      <h1>My Profile</h1>
      <p>Name: Test User</p>
      <p>Email: test@example.com</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Profile
