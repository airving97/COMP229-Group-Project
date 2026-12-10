
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppData } from '../context/useAppData.js'

function Login() {
  const { login, error } = useAppData()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    const form = new FormData(event.currentTarget)
    const success = await login({
      email: form.get('email'),
      password: form.get('password'),
    })
    setSubmitting(false)
    if (success) navigate('/dashboard')
  }

  return (
    <>
      <header>
        <div className="logo">
          Career<span>Connect</span>
        </div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Welcome Back!</h1>
          <p>Login to manage your job applications and appointments.</p>

          <form id="loginForm" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" required />
            </div>

            <button type="submit" className="button" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {error && <p role="alert">{error}</p>}

          <p>
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </section>
      </main>

      <footer>
        <p>© 2026 CareerConnect | COMP229 Group Project</p>
      </footer>
    </>
  )
}

export default Login
