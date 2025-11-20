import { Link, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import BlogAdminPage from './BlogAdminPage'
import PhotosAdminPage from './PhotosAdminPage'
import { Auth } from 'aws-amplify'

function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await Auth.signOut()
    navigate('/login')
  }

  return (
    <div className="d-flex">
      <div className="sidebar p-3">
        <h3 className="text-light mb-4">Admin</h3>
        <nav className="nav flex-column">
          <Link to="blogs" className="nav-link">Blogs</Link>
          <Link to="fotos" className="nav-link">Fotos</Link>
          <button className="btn btn-outline-light mt-3" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </nav>
      </div>
      <div className="flex-grow-1">
        <div className="topbar p-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0 text-light">Dashboard Admin</h5>
        </div>
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Navigate to="blogs" />} />
            <Route path="blogs" element={<BlogAdminPage />} />
            <Route path="fotos" element={<PhotosAdminPage />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
