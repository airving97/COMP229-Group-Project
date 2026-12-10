import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAppData } from '../context/useAppData.js'

/* Pages a visitor sees before logging in */
const PUBLIC_PATHS = ['/', '/login', '/register']

function LogoContent() {
  return (
    <>
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt=""
        className="logo-img"
      />
      <span className="logo-text">
        Career<span>Connect</span>
      </span>
    </>
  )
}


function ExploreDropdown() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="nav-dropdown" ref={wrapperRef}>
      <button
        type="button"
        className="nav-dropdown-toggle"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Explore
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="nav-dropdown-menu">
          <Link to="/jobs" onClick={() => setOpen(false)}>Job Tracker</Link>
          <Link to="/appointments" onClick={() => setOpen(false)}>Appointments</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
        </div>
      )}
    </div>
  )
}

function Layout() {
  const { pathname } = useLocation()
  const { logout } = useAppData()
  const isPublic = PUBLIC_PATHS.includes(pathname)

  return (
    <>
      <header>
        <Link to="/" className="logo">
          <LogoContent />
        </Link>

        {isPublic ? (
          <nav>
            {/* Scroll link only makes sense on the Home page */}
            {pathname === '/' && <a href="#features">Features</a>}
            <ExploreDropdown />
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="nav-cta">Get Started</NavLink>
          </nav>
        ) : (
          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/jobs">Job Tracker</NavLink>
            <NavLink to="/appointments">Appointments</NavLink>
            <NavLink to="/login" onClick={logout}>Logout</NavLink>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo">
              <LogoContent />
            </div>
            <p>
              Track your job applications and book career appointments
              in one place.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/jobs">Job Tracker</Link></li>
              <li><Link to="/appointments">Appointments</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 CareerConnect | COMP229 Group Project</p>
        </div>
      </footer>
    </>
  )
}

export default Layout