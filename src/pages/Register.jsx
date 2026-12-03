
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.target
    const firstName = form.firstName.value
    const lastName = form.lastName.value
    const email = form.email.value
    const password = form.password.value
    const confirmPassword = form.confirmPassword.value

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    try {
      setMessage('Creating account...')

      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`,
          email,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      setMessage('Registration successful! Redirecting to login...')

      setTimeout(() => navigate('/login'), 1500)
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
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Create Your Account</h1>
          <p>Join CareerConnect and organize your job search in one place.</p>

          <form id="registerForm" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" name="firstName" required />
            </div>

            <div>
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" name="lastName" required />
            </div>

            <div>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" required />
            </div>

            <div>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" name="confirmPassword" required />
            </div>

            <button type="submit" className="button">
              Create Account
            </button>
          </form>

          {message && <p role="status">{message}</p>}

          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </section>
      </main>

      <footer>
        <p>© 2026 CareerConnect | COMP229 Group Project</p>
      </footer>
    </>
  )
}

export default Register
