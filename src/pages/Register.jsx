
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppData } from '../context/useAppData.js'

function Register() {
  const { register, error } = useAppData()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    const confirmPassword = form.get('confirmPassword')

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.')
      return
    }

    setValidationError('')
    setSubmitting(true)
    const success = await register({
      firstName: form.get('firstName'),
      lastName: form.get('lastName'),
      email: form.get('email'),
      password,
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
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                required
              />
            </div>

            <button type="submit" className="button" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          {(validationError || error) && (
            <p role="alert">{validationError || error}</p>
          )}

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
