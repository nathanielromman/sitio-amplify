import { useState } from 'react'
import { Auth } from 'aws-amplify'
import { Link, useNavigate } from 'react-router-dom'

function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      await Auth.signUp({
        username: email,
        password,
        attributes: {
          email,
        },
      })
      setMessage('Registro exitoso. Revisa tu correo para confirmar.')
      // Puedes redirigir al login si ya confirmaste manualmente
      setTimeout(() => navigate('/login'), 3000)
    } catch (err) {
      setError(err.message || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="card bg-dark text-light" style={{ width: '400px' }}>
        <div className="card-body">
          <h3 className="card-title mb-4 text-center">Registro Admin</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button className="btn btn-primary w-100" type="submit" disabled={loading}>
              {loading ? 'Creando...' : 'Registrarse'}
            </button>
          </form>
          <div className="mt-3 text-center">
            <small>
              ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
            </small>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
