import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Icons from '../components/Icons';
import logoSvg from '../assets/logo.svg';

export default function Login() {
  const navigate = useNavigate();

  // Login form values
  const [email, setEmail] = useState('admin@backupguard.io');
  const [password, setPassword] = useState('password123');

  // Show/hide password
  const [showPassword, setShowPassword] = useState(false);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Handle login form submission
  const handleSubmit = async (e) => {
    // Stop the browser from refreshing the page
    e.preventDefault();

    // Start loading
    setLoading(true);

    try {
      // Send login request to Spring Boot backend
      const response = await fetch(
        'http://localhost:2300/api/users/login',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          // Send email and password to backend
          body: JSON.stringify({
            email: email,
            password: password
          })
        }
      );

      // Convert backend JSON response into JavaScript object
      const data = await response.json();

      console.log('Backend response:', data);

      // If login failed
      if (!response.ok) {
        alert(data.message || 'Login failed');
        return;
      }

      // Login successful
      console.log('Login successful');

      // Store logged-in user information in browser
      localStorage.setItem(
        'user',
        JSON.stringify(data)
      );

      // Go to dashboard
      navigate('/');

    } catch (error) {

      // Backend could not be reached
      console.error('Login error:', error);

      alert(
        'Unable to connect to backend. Make sure Spring Boot is running.'
      );

    } finally {

      // Stop loading
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">

      <div className="auth-card">

        {/* ================= HEADER ================= */}

        <div className="auth-header">

          <img
            src={logoSvg}
            alt="BackupGuard Logo"
            className="auth-logo"
          />

          <h2 className="auth-title">
            BackupGuard
          </h2>

          <p className="auth-subtitle">
            Secure Backup & Recovery Management System
          </p>

        </div>


        {/* ================= LOGIN FORM ================= */}

        <form onSubmit={handleSubmit}>

          {/* ================= EMAIL ================= */}

          <div className="form-group">

            <label className="form-label">
              Administrator / Operator Email
            </label>

            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@backupguard.io"
              required
            />

          </div>


          {/* ================= PASSWORD ================= */}

          <div
            className="form-group"
            style={{ position: 'relative' }}
          >

            <label className="form-label">
              Password
            </label>

            <div style={{ position: 'relative' }}>

              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                style={{ paddingRight: 40 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />

              {/* Show / Hide Password Button */}

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              >

                <Icons.Eye size={16} />

              </button>

            </div>

          </div>


          {/* ================= REMEMBER SESSION ================= */}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              margin: '14px 0 22px'
            }}
          >

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >

              <input
                type="checkbox"
                defaultChecked
              />

              <span>
                Remember session
              </span>

            </label>


            <a
              href="#forgot"
              style={{
                fontSize: '0.82rem'
              }}
            >
              Forgot credentials?
            </a>

          </div>


          {/* ================= LOGIN BUTTON ================= */}

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '11px',
              fontSize: '0.95rem'
            }}
            disabled={loading}
          >

            {loading
              ? 'Authenticating...'
              : 'Sign In to BackupGuard'
            }

          </button>

        </form>


        {/* ================= REGISTER LINK ================= */}

        <div className="auth-footer-text">

          Don't have an operator account?{' '}

          <Link
            to="/register"
            style={{
              fontWeight: 600
            }}
          >
            Register new vault
          </Link>

        </div>

      </div>

    </div>
  );
}