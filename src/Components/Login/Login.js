import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    let registered = null;
    try { registered = JSON.parse(localStorage.getItem('registeredUser')); } catch { registered = null; }
    if (registered && registered.email === email && registered.password === password) {
      localStorage.setItem('authToken', 'stayhealthy-session');
      localStorage.setItem('user', JSON.stringify({
        name: registered.name, email: registered.email, phone: registered.phone,
      }));
      window.dispatchEvent(new Event('auth-change'));
      navigate('/');
    } else if (!registered) {
      setError('No account found for this email. Please sign up first.');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>
        <p className="auth-switch">Are you a new member? <Link to="/signup">Sign Up Here</Link></p>
        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email</label>
          <input
            id="email" type="email" required placeholder="Enter your email"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password" type="password" required placeholder="Enter your password"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block">Login</button>
          <button
            type="button" className="btn btn-ghost btn-block"
            onClick={() => { setEmail(''); setPassword(''); setError(''); }}
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
