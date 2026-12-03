
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('Logging in...')

    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setMessage('Login successful!')

      navigate('/')
    } catch (error) {
      setMessage(error.message)
    }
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
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <button type="submit" className="button">Login</button>
          </form>

          {message && <p role="status">{message}</p>}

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
