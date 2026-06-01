import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const APPS = [
  {
    id: 'hiring',
    name: 'Smile Hiring',
    description: 'Post jobs, track applicants, schedule interviews and send offers.',
    category: 'People',
    url: 'https://cerulean-cannoli-875d15.netlify.app',
    status: 'live',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: 'investments',
    name: 'Smile Investments',
    description: 'Portfolio tracking, deal flow management and investor reporting.',
    category: 'Finance',
    url: null,
    status: 'coming_soon',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
  },
  {
    id: 'tyroo',
    name: 'Tyroo Utilisation',
    description: 'Resource utilisation tracking and capacity planning for Tyroo.',
    category: 'Operations',
    url: null,
    status: 'coming_soon',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
]

const CATEGORY_COLORS = {
  People:     { bg: '#FFF0F1', color: '#C0121F' },
  Finance:    { bg: '#EAF3DE', color: '#27500A' },
  Operations: { bg: '#E6F1FB', color: '#0C447C' },
}

export default function Portal() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/login')
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div style={{ minHeight: '100vh', background: '#F7F7F7', display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#E8192C',
        padding: '0 2.5rem',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <SmileLogo />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, color: '#fff' }}>{profile?.full_name}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)', textTransform: 'capitalize' }}>
              {profile?.role?.replace('_', ' ')}
            </div>
          </div>
          <div style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: '13px',
          }}>
            {profile?.full_name?.charAt(0).toUpperCase()}
          </div>
          <button
            onClick={handleSignOut}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#fff',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      <div style={{ flex: 1, maxWidth: '1100px', margin: '0 auto', width: '100%', padding: '3rem 2.5rem' }}>

        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 600, color: '#111', marginBottom: '6px' }}>
            {greeting}, {firstName}
          </h1>
          <p style={{ fontSize: '15px', color: '#666' }}>
            Welcome to the Smile Group internal portal. Select an app to get started.
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            All apps
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1px',
          background: '#E0E0E0',
          border: '1px solid #E0E0E0',
        }}>
          {APPS.map(app => (
            <AppTile key={app.id} app={app} />
          ))}
        </div>

        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #E0E0E0' }}>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <StatCard label="Apps live" value="1" />
            <StatCard label="Apps in development" value="2" />
            <StatCard label="Your role" value={profile?.role?.replace('_', ' ') || '—'} capitalize />
          </div>
        </div>
      </div>

      <footer style={{
        background: '#111',
        padding: '1.5rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <SmileLogo small />
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
          © {new Date().getFullYear()} Smile Group. Internal use only.
        </p>
      </footer>
    </div>
  )
}

function AppTile({ app }) {
  const isLive = app.status === 'live'
  const cat = CATEGORY_COLORS[app.category] || { bg: '#F0F0F0', color: '#666' }

  function handleClick() {
    if (isLive && app.url) window.open(app.url, '_blank')
  }

  return (
    <div
      onClick={handleClick}
      style={{
        background: '#fff',
        padding: '2rem',
        cursor: isLive ? 'pointer' : 'default',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        transition: 'background 0.15s',
        opacity: isLive ? 1 : 0.75,
        position: 'relative',
      }}
      onMouseEnter={e => { if (isLive) e.currentTarget.style.background = '#FAFAFA' }}
      onMouseLeave={e => { e.currentTarget.style.background = '#fff' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{
          width: '52px', height: '52px',
          background: isLive ? '#E8192C' : '#F0F0F0',
          color: isLive ? '#fff' : '#aaa',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {app.icon}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
          <span style={{
            fontSize: '10px', fontWeight: 600, padding: '3px 8px',
            background: cat.bg, color: cat.color,
            textTransform: 'uppercase', letterSpacing: '0.06em',
          }}>
            {app.category}
          </span>
          <span style={{
            fontSize: '10px', fontWeight: 600, padding: '3px 8px',
            background: isLive ? '#EAF3DE' : '#F0F0F0',
            color: isLive ? '#27500A' : '#999',
            textTransform: 'uppercase', letterSpacing: '0.06em',
          }}>
            {isLive ? '● Live' : 'Coming soon'}
          </span>
        </div>
      </div>

      <div>
        <div style={{ fontSize: '17px', fontWeight: 600, color: '#111', marginBottom: '6px' }}>{app.name}</div>
        <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>{app.description}</div>
      </div>

      {isLive && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '13px', fontWeight: 500, color: '#E8192C',
          marginTop: 'auto',
        }}>
          Open app
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, capitalize }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{ fontSize: '11px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
      <div style={{ fontSize: '22px', fontWeight: 600, color: '#111', textTransform: capitalize ? 'capitalize' : 'none' }}>{value}</div>
    </div>
  )
}

function SmileLogo({ small }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
      <svg width={small ? 22 : 28} height={small ? 22 : 28} viewBox="0 0 100 100" fill="none">
        <polygon points="50,4 96,28 96,72 50,96 4,72 4,28" fill="none" stroke="white" strokeWidth="8"/>
        <polygon points="50,20 80,37 80,63 50,80 20,63 20,37" fill="white"/>
      </svg>
      <span style={{
        color: '#fff', fontWeight: 700,
        fontSize: small ? '14px' : '17px',
        letterSpacing: '-0.3px', textTransform: 'lowercase',
      }}>
        smile group
      </span>
    </div>
  )
}
