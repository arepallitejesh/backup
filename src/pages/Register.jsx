import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';

export default function Register() {
  const navigate = useNavigate();

  // Form values
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous error
    setError('');

    // Check passwords
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      // Send registration request to Spring Boot
      const response = await fetch(
        'http://localhost:2300/api/users',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            fullName: fullName,
            email: email,
            passwordHash: password,
            role: 'OPERATOR',
            status: 'ACTIVE'
          })
        }
      );

      // Convert backend response to JavaScript object
      const data = await response.json();

      console.log('Registration response:', data);

      // Registration failed
      if (!response.ok) {
        setError(
          data.message || 'Registration failed.'
        );
        return;
      }

      // Registration successful
      alert('Registration successful! Please sign in.');

      // Go to login page
      navigate('/login');

    } catch (error) {
      console.error('Registration error:', error);

      setError(
        'Unable to connect to backend. Make sure Spring Boot is running.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">

      <div
        className="auth-card"
        style={{ maxWidth: 480 }}
      >

        {/* Header */}

        <div className="auth-header">

          <img
            src={logoSvg}
            alt="BackupGuard Logo"
            className="auth-logo"
          />

          <h2 className="auth-title">
            Create Vault Account
          </h2>

          <p className="auth-subtitle">
            Initialize your BackupGuard backup node & cluster
          </p>

        </div>


        {/* Error message */}

        {error && (
          <div
            style={{
              padding: 10,
              background: 'var(--danger-light)',
              color: 'var(--danger)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 16,
              fontSize: '0.84rem'
            }}
          >
            {error}
          </div>
        )}


        {/* Registration form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="form-group">

            <label className="form-label">
              Full Name
            </label>

            <input
              type="text"
              className="form-input"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              placeholder="e.g. Arun Kumar"
              required
            />

          </div>


          {/* Email */}

          <div className="form-group">

            <label className="form-label">
              Corporate Email
            </label>

            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="admin@company.com"
              required
            />

          </div>


          {/* Password + Confirm Password */}

          <div className="form-row-2">

            <div className="form-group">

              <label className="form-label">
                Master Password
              </label>

              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="••••••••"
                required
              />

            </div>


            <div className="form-group">

              <label className="form-label">
                Confirm Password
              </label>

              <input
                type="password"
                className="form-input"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="••••••••"
                required
              />

            </div>

          </div>


          {/* Register button */}

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '11px',
              marginTop: 12
            }}
            disabled={loading}
          >

            {loading
              ? 'Creating account...'
              : 'Complete Registration'
            }

          </button>

        </form>


        {/* Login link */}

        <div className="auth-footer-text">

          Already registered an operator account?{' '}

          <Link
            to="/login"
            style={{ fontWeight: 600 }}
          >
            Sign in
          </Link>

        </div>

      </div>

    </div>
  );
}