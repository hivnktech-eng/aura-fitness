import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, UserPlus, ShieldAlert } from 'lucide-react';

export default function LoginRegister() {
  const { loginUser, registerUser, demoLogin } = useStore();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError('Please enter both email and password.');
        return;
      }
      loginUser(formData.email, formData.password);
    } else {
      if (!formData.name || !formData.email || !formData.phone || !formData.password) {
        setError('All fields are required for registry.');
        return;
      }
      registerUser(formData.name, formData.email, formData.phone, formData.password);
    }
    navigate('/account');
  };

  const handleDemoSignIn = (isAdmin = false) => {
    demoLogin(isAdmin);
    navigate(isAdmin ? '/admin' : '/account');
  };

  return (
    <div className="luxury-container fade-in" style={{
      padding: '5rem 0',
      fontFamily: 'var(--font-primary)',
      maxWidth: '450px',
      margin: '0 auto'
    }}>
      {/* Icon logo */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <Lock size={32} style={{ color: '#fff', marginBottom: '1rem' }} />
        <h1 style={{ fontSize: '1.5rem', letterSpacing: '0.15em', fontWeight: 300 }}>
          {isLogin ? 'CLIENT SIGN IN' : 'CLIENT REGISTER'}
        </h1>
        <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem', letterSpacing: '0.05em' }}>
          {isLogin ? 'ENTER CREDENTIALS TO ACCESS APEX TRACKING' : 'CREATE YOUR AURA ATHLETIC IDENTITY'}
        </p>
      </div>

      {error && (
        <div style={{
          backgroundColor: 'rgba(255, 51, 51, 0.1)',
          border: '1px solid #ff3333',
          padding: '0.75rem',
          fontSize: '0.8rem',
          color: '#ff3333',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}

      {/* Main form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Name (Register only) */}
        {!isLogin && (
          <div>
            <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>FULL NAME</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Vikram Malhotra"
              className="luxury-input"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
          <input
            type="email"
            name="email"
            required
            placeholder="vikram@corporatelife.com"
            className="luxury-input"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Phone (Register only) */}
        {!isLogin && (
          <div>
            <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>CONTACT NUMBER</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="+91 98765 43210"
              className="luxury-input"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: '0.7rem', color: '#666', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>PASSWORD</label>
          <input
            type="password"
            name="password"
            required
            placeholder="••••••••"
            className="luxury-input"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
          {isLogin ? 'SIGN IN' : 'REGISTER ACCOUNT'}
        </button>

        {/* Switch mode */}
        <button 
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setError('');
          }}
          style={{
            fontSize: '0.75rem',
            color: '#888',
            textAlign: 'center',
            cursor: 'pointer',
            marginTop: '0.5rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#888'}
        >
          {isLogin ? "DON'T HAVE AN ACCOUNT? REGISTER" : "ALREADY REGISTERED? SIGN IN"}
        </button>
      </form>

      {/* Demo helper shortcuts */}
      <div style={{
        marginTop: '3rem',
        borderTop: '1px solid #111',
        paddingTop: '2rem',
        textAlign: 'center'
      }}>
        <span style={{ fontSize: '0.7rem', color: '#444', display: 'block', marginBottom: '1rem', letterSpacing: '0.1em' }}>DEMO TESTING SHORTCUTS</span>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button 
            onClick={() => handleDemoSignIn(false)}
            className="btn-secondary"
            style={{ fontSize: '0.75rem', display: 'flex', gap: '6px', alignItems: 'center', justifyContent: 'center' }}
          >
            <UserPlus size={14} /> DEMO CUSTOMER LOGIN
          </button>
          
          <button 
            onClick={() => handleDemoSignIn(true)}
            className="btn-secondary"
            style={{ fontSize: '0.75rem', borderColor: '#d4af37', color: '#d4af37', display: 'flex', gap: '6px', alignItems: 'center', justifyContent: 'center' }}
          >
            <ShieldAlert size={14} /> DEMO ADMIN LOGIN
          </button>
        </div>
      </div>
    </div>
  );
}
