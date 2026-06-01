import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F7F7F7',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <header style={{
        background: '#E8192C',
        padding: '0 2.5rem',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <SmileLogo />
      </header>

      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}>
        <div style={{
          background: '#fff',
          border: '1px solid #E0E0E0',
          width: '100%',
          maxWidth: '400px',
          padding: '2.5rem',
        }}>
          <h1 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '6px' }}>Sign in</h1>
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '2rem' }}>
            Access is restricted to Smile Group employees.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@smilegroup.com"
                style={{ border: '1px solid #E0E0E0', padding: '10px 12px', fontSize: '14px', outline: 'none', borderRadius: '0' }}
                onFocus={e => e.target.style.borderColor = '#E8192C'}
                onBlur={e => e.target.style.borderColor = '#E0E0E0'}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={{ border: '1px solid #E0E0E0', padding: '10px 12px', fontSize: '14px', outline: 'none', borderRadius: '0' }}
                onFocus={e => e.target.style.borderColor = '#E8192C'}
                onBlur={e => e.target.style.borderColor = '#E0E0E0'}
              />
            </div>

            {error && (
              <div style={{ fontSize: '13px', color: '#C0121F', background: '#FFF0F1', borderLeft: '3px solid #E8192C', padding: '8px 12px' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? '#aaa' : '#E8192C',
                color: '#fff',
                border: 'none',
                padding: '11px',
                fontSize: '14px',
                fontWeight: 600,
                marginTop: '0.5rem',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Signing in…' : 'Sign in →'}
            </button>
          </form>

          <p style={{ fontSize: '12px', color: '#aaa', textAlign: 'center', marginTop: '1.5rem' }}>
            Don't have access? Contact your HR administrator.
          </p>
        </div>
      </div>

      <footer style={{ padding: '1.5rem 2.5rem', borderTop: '1px solid #E0E0E0', background: '#fff' }}>
        <p style={{ fontSize: '12px', color: '#aaa' }}>© {new Date().getFullYear()} Smile Group. All rights reserved.</p>
      </footer>
    </div>
  )
}

function SmileLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <svg width="28" height="28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,4 96,28 96,72 50,96 4,72 4,28" fill="none" stroke="white" strokeWidth="8"/>
        <polygon points="50,20 80,37 80,63 50,80 20,63 20,37" fill="white"/>
      </svg>
      <span style={{ color: '#fff', fontWeight: 700, fontSize: '17px', letterSpacing: '-0.3px', textTransform: 'lowercase' }}>smile group</span>
    </div>
  )
}
