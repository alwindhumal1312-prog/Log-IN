import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, User, CheckSquare, Square, ArrowRight, ShieldCheck } from 'lucide-react';
import './LoginCard.css';

const LoginCard = ({ view = 'login', setView, onLoginSuccess, triggerAlert }) => {
  // Input fields state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Field validation and focus states
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Clear inputs when swapping between views
  useEffect(() => {
    setEmail('');
    setPassword('');
    setName('');
    setConfirmPassword('');
    setAgreeTerms(false);
  }, [view]);

  // Validation function
  const validateForm = () => {
    if (!email) {
      triggerAlert('error', 'Please enter your email address.');
      return false;
    }

    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      triggerAlert('error', 'Please enter a valid email address (e.g. name@example.com).');
      return false;
    }

    if (!password) {
      triggerAlert('error', 'Please enter your password.');
      return false;
    }

    if (password.length < 6) {
      triggerAlert('error', 'Password must be at least 6 characters long.');
      return false;
    }

    if (view === 'signup') {
      if (!name) {
        triggerAlert('error', 'Please enter your full name.');
        return false;
      }
      if (password !== confirmPassword) {
        triggerAlert('error', 'Passwords do not match. Please verify.');
        return false;
      }
      if (!agreeTerms) {
        triggerAlert('error', 'You must agree to the Terms and Conditions to proceed.');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Mock network request delays
    setTimeout(() => {
      setIsSubmitting(false);
      if (view === 'login') {
        triggerAlert('success', `Welcome back to NexCart! Logging in...`);
        setTimeout(() => {
          onLoginSuccess(email);
        }, 1000);
      } else {
        triggerAlert('success', 'Account created successfully! Switching to Login...');
        setTimeout(() => {
          setView('login');
        }, 1500);
      }
    }, 1200);
  };

  const handleGoogleSignIn = () => {
    setIsSubmitting(true);
    triggerAlert('warning', 'Connecting with Google secure authentication...');

    setTimeout(() => {
      setIsSubmitting(false);
      triggerAlert('success', 'Successfully authenticated with Google!');
      setTimeout(() => {
        onLoginSuccess('google.user@gmail.com');
      }, 1000);
    }, 1500);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!email) {
      triggerAlert('error', 'Please fill in your email address to reset your password.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      triggerAlert('error', 'Please enter a valid email address.');
      return;
    }

    triggerAlert('success', `Password recovery link successfully sent to ${email}`);
  };

  return (
    <div className="login-card-container">
      <div className="login-card glass-effect animate-slide-up">
        {/* Decorative Top Glow */}
        <div className="card-top-glow"></div>

        {/* Card Header */}
        <div className="card-header">
          <h1 className="card-title">
            {view === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="card-subtitle">
            {view === 'login'
              ? 'Enter your credentials to access your premium shopping experience'
              : 'Join NexCart today and unlock exclusive member benefits'}
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Full Name Input (Sign Up Only) */}
          {view === 'signup' && (
            <div className={`input-group ${nameFocused || name ? 'focused' : ''}`}>
              <span className="input-icon-wrapper">
                <User size={18} className="input-icon" />
              </span>
              <input
                type="text"
                id="signup-name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setNameFocused(true)}
                onBlur={() => setNameFocused(false)}
                required
              />
              <label htmlFor="signup-name" className="floating-label">
                Full Name
              </label>
            </div>
          )}

          {/* Email Input */}
          <div className={`input-group ${emailFocused || email ? 'focused' : ''}`}>
            <span className="input-icon-wrapper">
              <Mail size={18} className="input-icon" />
            </span>
            <input
              type="email"
              id="auth-email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              required
            />
            <label htmlFor="auth-email" className="floating-label">
              Email Address
            </label>
          </div>

          {/* Password Input */}
          <div className={`input-group ${passwordFocused || password ? 'focused' : ''}`}>
            <span className="input-icon-wrapper">
              <Lock size={18} className="input-icon" />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              id="auth-password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              required
            />
            <label htmlFor="auth-password" className="floating-label">
              Password
            </label>
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Confirm Password Input (Sign Up Only) */}
          {view === 'signup' && (
            <div className={`input-group ${confirmPasswordFocused || confirmPassword ? 'focused' : ''}`}>
              <span className="input-icon-wrapper">
                <Lock size={18} className="input-icon" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                id="signup-confirm-password"
                className="form-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={() => setConfirmPasswordFocused(true)}
                onBlur={() => setConfirmPasswordFocused(false)}
                required
              />
              <label htmlFor="signup-confirm-password" className="floating-label">
                Confirm Password
              </label>
            </div>
          )}

          {/* Form Actions (Remember me & Forgot Password) */}
          {view === 'login' ? (
            <div className="form-options">
              <label className="remember-me-checkbox" onClick={() => setRememberMe(!rememberMe)}>
                <span className="checkbox-icon">
                  {rememberMe ? (
                    <CheckSquare size={18} className="checked" />
                  ) : (
                    <Square size={18} className="unchecked" />
                  )}
                </span>
                <span className="checkbox-text">Remember Me</span>
              </label>
              <a href="#forgot" className="forgot-link" onClick={handleForgotPassword}>
                Forgot Password?
              </a>
            </div>
          ) : (
            <div className="form-options">
              <label className="remember-me-checkbox" onClick={() => setAgreeTerms(!agreeTerms)}>
                <span className="checkbox-icon">
                  {agreeTerms ? (
                    <CheckSquare size={18} className="checked" />
                  ) : (
                    <Square size={18} className="unchecked" />
                  )}
                </span>
                <span className="checkbox-text flex-terms">
                  I agree to the <a href="#privacy" className="inline-link">Privacy Policy</a> & <a href="#terms" className="inline-link">Terms</a>
                </span>
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="spinner"></span>
            ) : (
              <>
                <span>{view === 'login' ? 'Login to Account' : 'Register Account'}</span>
                <ArrowRight size={16} className="btn-arrow" />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="auth-divider">
            <span className="divider-line"></span>
            <span className="divider-text">or continue with</span>
            <span className="divider-line"></span>
          </div>

          {/* Google SSO Button */}
          <button
            type="button"
            className="google-sso-btn"
            onClick={handleGoogleSignIn}
            disabled={isSubmitting}
          >
            {/* Google Vector Icon */}
            <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.1.14 1.14 2.97-1.14 2.2-2.9 3.93-5.14 5.18v4.3h8.34c4.86-4.47 7.65-11.08 7.65-16.3Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-7.73-6c-2.16 1.45-4.92 2.3-7.93 2.3-6.1 0-11.27-4.13-13.12-9.7H.2v4.51C2.18 20.33 6.78 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M4.15 13.69A7.2 7.2 0 0 1 3.75 12c0-.58.1-1.15.25-1.69V5.8H.2A11.96 11.96 0 0 0 0 12c0 2.23.6 4.32 1.64 6.13l2.51-4.44Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 6.78 0 2.18 3.67.2 8.31l4.15 3.23c1.85-5.57 7.02-9.7 13.12-9.7Z"
              />
            </svg>
            <span className="google-btn-text">Sign In with Google</span>
          </button>
        </form>

        {/* View Toggle Footer */}
        <div className="card-footer">
          <p className="toggle-view-text">
            {view === 'login' ? (
              <>
                Don't have an account?{' '}
                <button className="toggle-view-btn" onClick={() => setView('signup')} id="toggle-signup-link">
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button className="toggle-view-btn" onClick={() => setView('login')} id="toggle-login-link">
                  Login
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;
