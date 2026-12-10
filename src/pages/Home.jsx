import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      
      <section className="home-hero">
        <div className="home-hero-inner">
          <div>
            <h1>Your job search, organized.</h1>
            <p>
              Track every application, follow its status, and book career
              appointments, all in one place.
            </p>

            <div className="home-hero-actions">
              <Link className="button" to="/register">Get Started</Link>
              <Link className="button button-outline" to="/login">Log in</Link>
            </div>
          </div>

          {/* Small preview of the app (decorative, built with HTML/CSS) */}
          <div className="preview" aria-hidden="true">
            <div className="preview-title">Your applications</div>

            <div className="preview-row">
              <div>
                <strong>Software Developer</strong>
                <span className="sub">Google</span>
              </div>
              <span className="badge badge-review">Under Review</span>
            </div>

            <div className="preview-row">
              <div>
                <strong>Web Developer Intern</strong>
                <span className="sub">Microsoft</span>
              </div>
              <span className="badge badge-interview">Interview</span>
            </div>

            <div className="preview-row">
              <div>
                <strong>Junior Programmer</strong>
                <span className="sub">Amazon</span>
              </div>
              <span className="badge badge-applied">Applied</span>
            </div>

            <div className="preview-row">
              <div>
                <strong>Resume Review</strong>
                <span className="sub">Next appointment</span>
              </div>
              <span className="badge badge-online">Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 2. FEATURES ========== */}
      <section className="home-section" id="features">
        <h2>Everything for your job search</h2>
        <p className="section-intro">
          Two tools that work together, so nothing slips through the cracks.
        </p>

        <div className="home-cards">
          <Link to="/jobs" className="home-card">
            <div className="home-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <path d="M3 13h18" />
              </svg>
            </div>
            <h3>Job Application Tracker</h3>
            <p>
              Record the jobs you have applied for and update each status as
              you hear back.
            </p>
            <span className="home-card-link">Open Job Tracker</span>
          </Link>

          <Link to="/appointments" className="home-card">
            <div className="home-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
            </div>
            <h3>Appointment Booking</h3>
            <p>
              Book career appointments online or in person, and reschedule
              them whenever your plans change.
            </p>
            <span className="home-card-link">Open Appointments</span>
          </Link>

          <Link to="/dashboard" className="home-card">
            <div className="home-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h3>One Simple Dashboard</h3>
            <p>
              See how many applications and appointments you have at a glance,
              then jump straight into either one.
            </p>
            <span className="home-card-link">Open Dashboard</span>
          </Link>
        </div>
      </section>

      {/* ========== 3. HOW IT WORKS ========== */}
      <div className="home-band">
        <section className="home-section">
          <h2>How it works</h2>
          <p className="section-intro">Get set up in three steps.</p>

          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Create your account</h3>
              <p>Register with your email to get your own dashboard.</p>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Track your applications</h3>
              <p>Add each job you apply for and keep its status up to date.</p>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Book an appointment</h3>
              <p>Pick a type, date and time for support when you need it.</p>
            </div>
          </div>
        </section>
      </div>

      {/* ========== 4. APPOINTMENTS WE OFFER ========== */}
      <section className="home-section">
        <h2>Support you can book</h2>
        <p className="section-intro">
          Meet online or in person, whichever suits you.
        </p>

        <div className="services">
          <div className="service">
            <h3>Career Counselling</h3>
            <p>Talk through your goals and plan your next steps.</p>
          </div>

          <div className="service">
            <h3>Resume Review</h3>
            <p>Get feedback on your resume before you apply.</p>
          </div>

          <div className="service">
            <h3>Interview Preparation</h3>
            <p>Practise answers and get ready for upcoming interviews.</p>
          </div>
        </div>
      </section>

      {/* ========== 5. CALL TO ACTION ========== */}
      <section className="home-cta">
        <h2>Ready to get organized?</h2>
        <p>Create a free account and add your first application today.</p>
        <Link className="button" to="/register">Create your account</Link>
      </section>
    </>
  )
}

export default Home
