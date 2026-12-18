
import { useState } from 'react';
import './App.css';
import Dashboard from './Dashboard';
import ProviderDashboard from './providerdashboard';

function Brand({ footer = false }) {
  return (
    <a href="#home" className={`brand ${footer ? 'footer-brand' : ''}`}>
      <span className="brand-icon">F</span>
      <span>Fuel <span className="orange">&</span> Fix</span>
    </a>
  );
}

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('fuelFixLoggedIn') === 'true'
  );

  const [userName, setUserName] = useState(
    localStorage.getItem('fuelFixUserName') || 'Customer'
  );

  const [userRole, setUserRole] = useState(
    localStorage.getItem('fuelFixUserRole') || 'Customer'
  );

  const openLogin = () => {
    setIsSignup(false);
    setShowLogin(true);
  };

  const openSignup = () => {
    setIsSignup(true);
    setShowLogin(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.fullName?.value.trim();
    const email = form.email.value.trim();
    const role = form.userRole.value;

    const finalName = isSignup && name
      ? name
      : email.split('@')[0];

    setUserName(finalName);
    setUserRole(role);
    setIsLoggedIn(true);

    localStorage.setItem('fuelFixLoggedIn', 'true');
    localStorage.setItem('fuelFixUserName', finalName);
    localStorage.setItem('fuelFixUserRole', role);

    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);

    localStorage.removeItem('fuelFixLoggedIn');
    localStorage.removeItem('fuelFixUserName');
    localStorage.removeItem('fuelFixUserRole');
  };

  if (isLoggedIn) {
    if (userRole === 'Provider') {
      return <ProviderDashboard />;
    }

    return (
      <Dashboard
        userName={userName}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <Brand />

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button className="login-link" onClick={openLogin}>Log in</button>
          <button className="signup-btn" onClick={openSignup}>Sign up</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              ROADSIDE HELP, MADE SIMPLE
            </div>

            <h1>
              Trouble on the road?
              <span> Help is closer than you think.</span>
            </h1>

            <p className="hero-description">
              Out of fuel or dealing with a vehicle breakdown?
              Find the roadside support you need, all in one place.
            </p>

            <div className="hero-actions">
              <a href="#fuel-service" className="primary-btn">Request fuel →</a>
              <a href="#mechanic-service" className="outline-btn">Find a mechanic</a>
            </div>

            <div className="hero-note">
              ✓ One platform for fuel and vehicle assistance
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85"
              alt="Mechanic working on a vehicle"
            />
            <div className="image-label">
              <span className="label-icon">🔧</span>
              <div>
                <strong>Vehicle assistance</strong>
                <small>Support for unexpected road problems</small>
              </div>
            </div>
            <div className="image-decoration"></div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-topline">OUR SERVICES</div>
          <div className="section-heading">
            <h2>What do you need help with?</h2>
            <p>Choose a service and tell us what happened.</p>
          </div>

          <div className="service-grid">
            <article className="service-card" id="fuel-service">
              <div className="service-card-top">
                <div className="service-icon fuel-icon">⛽</div>
                <span className="service-number">01</span>
              </div>
              <h3>Emergency Fuel Delivery</h3>
              <p>
                Ran out of petrol or diesel? Submit a request for
                fuel assistance at your location.
              </p>
              <a href="#contact" className="service-link">Request fuel →</a>
            </article>

            <article className="service-card" id="mechanic-service">
              <div className="service-card-top">
                <div className="service-icon repair-icon">🔧</div>
                <span className="service-number">02</span>
              </div>
              <h3>Vehicle Repair Assistance</h3>
              <p>
                Facing a flat tyre, engine issue or breakdown?
                Submit a request for mechanic assistance.
              </p>
              <a href="#contact" className="service-link">Find a mechanic →</a>
            </article>
          </div>
        </section>

        <section className="process-section section" id="how-it-works">
          <div className="section-topline">HOW IT WORKS</div>
          <div className="section-heading">
            <h2>Three simple steps</h2>
            <p>A straightforward way to request roadside assistance.</p>
          </div>

          <div className="process-grid">
            <div className="process-card">
              <span className="process-count">01</span>
              <h3>Select a service</h3>
              <p>Choose fuel delivery or vehicle repair assistance.</p>
            </div>
            <div className="process-card">
              <span className="process-count">02</span>
              <h3>Share your details</h3>
              <p>Describe the issue and provide your location details.</p>
            </div>
            <div className="process-card">
              <span className="process-count">03</span>
              <h3>Submit your request</h3>
              <p>Send your request for service-provider confirmation.</p>
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="about-copy">
            <div className="section-topline">ABOUT FUEL & FIX</div>
            <h2>Because every journey deserves peace of mind.</h2>
            <p>
              Fuel & Fix brings emergency fuel assistance and
              vehicle repair support together in one convenient
              platform. Our goal is to make it easier for drivers
              to request help when unexpected problems occur.
            </p>
            <a href="#services" className="primary-btn">Explore services →</a>
          </div>

          <div className="about-panel">
            <div className="about-panel-symbol">F<span>+</span></div>
            <h3>Fuel & Fix</h3>
            <p>Fuel support. Vehicle repair. One convenient platform.</p>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div>
            <div className="section-topline">NEED A HAND?</div>
            <h2>Let's get you back on your journey.</h2>
            <p>Choose the roadside service you need to get started.</p>
          </div>
          <a href="#services" className="cta-btn">View services →</a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <Brand footer />
          <p>Roadside assistance, brought together in one place.</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <button onClick={openLogin}>Login</button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fuel & Fix. All rights reserved.</span>
          <span>Designed to make roadside help simpler.</span>
        </div>
      </footer>

      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowLogin(false)}
            >×</button>

            <Brand />

            <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
            <p className="modal-subtitle">
              {isSignup
                ? 'Sign up to get started with Fuel & Fix.'
                : 'Log in to continue to your account.'}
            </p>

            <form onSubmit={handleLogin}>
              {isSignup && (
                <label>
                  Full name
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                  />
                </label>
              )}

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  minLength="6"
                  required
                />
              </label>

              <label>
                Login as
                <select name="userRole" defaultValue="Customer">
                  <option value="Customer">Customer</option>
                  <option value="Provider">Service Provider</option>
                </select>
              </label>

              <button type="submit" className="modal-submit">
                {isSignup ? 'Create account' : 'Log in'}
              </button>
            </form>

            <p className="switch-auth">
              {isSignup
                ? 'Already have an account?'
                : "Don't have an account?"}
              <button onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? 'Log in' : 'Sign up'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
