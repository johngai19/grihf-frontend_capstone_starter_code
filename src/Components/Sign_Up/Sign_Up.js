import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignUp() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSignUp = (e) => {
    e.preventDefault();
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone number (at least 10 digits).');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    localStorage.setItem('registeredUser', JSON.stringify(form));
    localStorage.setItem('authToken', 'stayhealthy-session');
    localStorage.setItem('user', JSON.stringify({
      name: form.name, email: form.email, phone: form.phone,
    }));
    window.dispatchEvent(new Event('auth-change'));
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>
        <p className="auth-switch">Already a member? <Link to="/login">Login</Link></p>
        <form onSubmit={handleSignUp}>
          <label htmlFor="name">Name</label>
          <input id="name" type="text" required placeholder="Enter your name" value={form.name} onChange={update('name')} />
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required placeholder="Enter your email" value={form.email} onChange={update('email')} />
          <label htmlFor="phone">Phone Number</label>
          <input id="phone" type="tel" required placeholder="Enter your phone number" value={form.phone} onChange={update('phone')} />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" required placeholder="Enter your password" value={form.password} onChange={update('password')} />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block">Sign Up</button>
          <button type="button" className="btn btn-ghost btn-block" onClick={() => setForm({ name: '', email: '', phone: '', password: '' })}>Reset</button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
