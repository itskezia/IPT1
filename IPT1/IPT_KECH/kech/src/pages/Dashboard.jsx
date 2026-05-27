import { useState, useEffect } from 'react'

import { useNavigate, NavLink } from 'react-router-dom'

import '../global.css'



const Dashboard = () => {

  const [profile, setProfile] = useState(null)

  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()



  useEffect(() => {

    const token = localStorage.getItem('authToken')

    if (!token) {

      navigate('/login')

      return

    }

    fetch('http://127.0.0.1:8000/auth/profile/', {

      headers: { Authorization: `Token ${token}` },

    })

      .then((res) => {

        if (!res.ok) {

          localStorage.removeItem('authToken')

          navigate('/login')

          return null

        }

        return res.json()

      })

      .then((data) => {

        if (data) setProfile(data)

        setLoading(false)

      })

      .catch(() => {

        navigate('/login')

      })

  }, [navigate])



  const handleLogout = () => {

    const token = localStorage.getItem('authToken')

    fetch('http://127.0.0.1:8000/auth/token/logout/', {

      method: 'POST',

      headers: { Authorization: `Token ${token}` },

    }).finally(() => {

      localStorage.removeItem('authToken')

      navigate('/login')

    })

  }



  if (loading) {

    return (

      <div className="bg-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>

        <div style={{ textAlign: 'center' }}>

          <p style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌸</p>

          <p style={{ color: 'var(--text-mid)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>Loading your beauty space...</p>

        </div>

      </div>

    )

  }



  const firstName = profile?.first_name || profile?.email?.split('@')[0] || 'Beauty'



  return (

    <div className="bg-wrapper">

      <nav className="navbar">

        <a href="/" className="navbar-brand">✦ Aphrodite</a>

        <ul className="navbar-links">

          <li><NavLink to="/">Home</NavLink></li>

          <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink></li>

          <li><NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>Profile</NavLink></li>

          <li>

            <button

              onClick={handleLogout}

              style={{

                background: 'linear-gradient(135deg, var(--pink-main), var(--pink-deep))',

                color: 'white',

                border: 'none',

                borderRadius: '50px',

                padding: '0.5rem 1.4rem',

                fontSize: '0.9rem',

                fontWeight: 500,

                cursor: 'pointer',

                fontFamily: "'DM Sans', sans-serif",

                boxShadow: '0 3px 12px rgba(232,84,122,0.3)',

                transition: 'all 0.25s ease',

              }}

              onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}

              onMouseLeave={e => e.target.style.transform = 'translateY(0)'}

            >

              Sign Out

            </button>

          </li>

        </ul>

      </nav>



      <main style={{ padding: '2.5rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>



        {/* Welcome Banner */}

        <div className="fade-up" style={{

          background: 'linear-gradient(135deg, rgba(255,255,255,0.85), rgba(252,228,236,0.8))',

          backdropFilter: 'blur(20px)',

          border: '1.5px solid rgba(255,182,208,0.35)',

          borderRadius: '24px',

          padding: '2.5rem',

          marginBottom: '2rem',

          boxShadow: '0 8px 32px rgba(232,84,122,0.12)',

          display: 'flex',

          alignItems: 'center',

          justifyContent: 'space-between',

          flexWrap: 'wrap',

          gap: '1rem',

        }}>

          <div>

            <p style={{ fontSize: '0.82rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--pink-deep)', marginBottom: '0.5rem' }}>

              ✦ Welcome Back

            </p>

            <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '2.2rem', color: 'var(--text-dark)', marginBottom: '0.4rem' }}>

              Hello, {firstName}! 🌸

            </h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>

              {[
                { label: 'Username', value: profile?.username || 'Not set' },
                { label: 'Email', value: profile?.email || 'Not set' },
                { label: 'Address', value: profile?.address || 'Not set' },
              ].map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(244,114,160,0.25)',
                  borderRadius: '16px',
                  padding: '0.9rem 1rem',
                  minWidth: '160px',
                }}>
                  <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pink-deep)', marginBottom: '0.3rem' }}>{item.label}</p>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-dark)', margin: 0 }}>{item.value}</p>
                </div>
              ))}

            </div>

          </div>

          <div style={{ fontSize: '4rem', opacity: 0.7 }}>💄</div>

        </div>



        {/* Stats Row */}

        <div className="fade-up-delay" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem', marginBottom: '2rem' }}>

          {[

            { icon: '✨', label: 'Beauty Points', value: '1,240', sub: '+80 this week' },

            { icon: '🛍️', label: 'My Orders', value: '5', sub: '2 pending' },

            { icon: '❤️', label: 'Wishlist', value: '12', sub: 'items saved' },

            { icon: '⭐', label: 'Reviews', value: '3', sub: 'products reviewed' },

          ].map((stat, i) => (

            <div key={i} style={{

              background: 'rgba(255,255,255,0.82)',

              backdropFilter: 'blur(20px)',

              border: '1.5px solid rgba(255,182,208,0.35)',

              borderRadius: '20px',

              padding: '1.5rem',

              boxShadow: '0 4px 16px rgba(232,84,122,0.08)',

              transition: 'transform 0.2s ease, box-shadow 0.2s ease',

              cursor: 'default',

            }}

              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,84,122,0.18)' }}

              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(232,84,122,0.08)' }}

            >

              <p style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{stat.icon}</p>

              <p style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--pink-deep)', fontFamily: "'Playfair Display', serif" }}>{stat.value}</p>

              <p style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-dark)', marginBottom: '0.2rem' }}>{stat.label}</p>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-mid)' }}>{stat.sub}</p>

            </div>

          ))}

        </div>



        {/* Main Content Grid */}

        <div className="fade-up-delay-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>



          {/* Profile Card */}

          <div style={{

            background: 'rgba(255,255,255,0.82)',

            backdropFilter: 'blur(20px)',

            border: '1.5px solid rgba(255,182,208,0.35)',

            borderRadius: '24px',

            padding: '2rem',

            boxShadow: '0 4px 16px rgba(232,84,122,0.08)',

          }}>

            <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>

              👤 My Profile

            </h3>

            {[

              { label: 'First Name', value: profile?.first_name || '—' },

              { label: 'Last Name', value: profile?.last_name || '—' },

              { label: 'Username', value: profile?.username || '—' },

              { label: 'Email', value: profile?.email || '—' },

              { label: 'Address', value: profile?.address || '—' },

              { label: 'Phone', value: profile?.phone || '—' },

            ].map((item, i) => (

              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 0', borderBottom: i < 4 ? '1px solid rgba(244,114,160,0.12)' : 'none' }}>

                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{item.label}</span>

                <span style={{ fontSize: '0.92rem', color: 'var(--text-dark)' }}>{item.value}</span>

              </div>

            ))}

          </div>



          {/* Quick Actions */}

          <div style={{

            background: 'rgba(255,255,255,0.82)',

            backdropFilter: 'blur(20px)',

            border: '1.5px solid rgba(255,182,208,0.35)',

            borderRadius: '24px',

            padding: '2rem',

            boxShadow: '0 4px 16px rgba(232,84,122,0.08)',

          }}>

            <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>

              ✦ Quick Actions

            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>

              {[

                { icon: '🛍️', label: 'Browse Products', desc: 'Explore our beauty collection' },

                { icon: '❤️', label: 'My Wishlist', desc: 'View saved items' },

                { icon: '📦', label: 'Track Orders', desc: 'Check your order status' },

                { icon: '⚙️', label: 'Account Settings', desc: 'Update your profile' },

              ].map((action, i) => (

                <div key={i} style={{

                  display: 'flex',

                  alignItems: 'center',

                  gap: '1rem',

                  padding: '0.8rem 1rem',

                  borderRadius: '12px',

                  border: '1px solid rgba(244,114,160,0.15)',

                  cursor: 'pointer',

                  transition: 'all 0.2s ease',

                  background: 'rgba(255,240,245,0.5)',

                }}

                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink-blush)'; e.currentTarget.style.borderColor = 'var(--pink-light)' }}

                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,240,245,0.5)'; e.currentTarget.style.borderColor = 'rgba(244,114,160,0.15)' }}

                >

                  <span style={{ fontSize: '1.4rem' }}>{action.icon}</span>

                  <div>

                    <p style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-dark)' }}>{action.label}</p>

                    <p style={{ fontSize: '0.78rem', color: 'var(--text-mid)' }}>{action.desc}</p>

                  </div>

                  <span style={{ marginLeft: 'auto', color: 'var(--pink-deep)', fontSize: '1rem' }}>›</span>

                </div>

              ))}

            </div>

          </div>



          {/* Recent Activity */}

          <div style={{

            background: 'rgba(255,255,255,0.82)',

            backdropFilter: 'blur(20px)',

            border: '1.5px solid rgba(255,182,208,0.35)',

            borderRadius: '24px',

            padding: '2rem',

            boxShadow: '0 4px 16px rgba(232,84,122,0.08)',

            gridColumn: '1 / -1',

          }}>

            <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>

              🕐 Recent Activity

            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>

              {[

                { icon: '✅', text: 'Account successfully activated', time: 'Just now' },

                { icon: '🔐', text: 'Logged in to Aphrodite', time: 'Today' },

                { icon: '📧', text: 'Email verification completed', time: 'Today' },

                { icon: '🌸', text: 'Welcome to Aphrodite Beauty!', time: 'Account created' },

              ].map((item, i) => (

                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.7rem 0', borderBottom: i < 3 ? '1px solid rgba(244,114,160,0.1)' : 'none' }}>

                  <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-dark)', flex: 1 }}>{item.text}</p>

                  <span style={{ fontSize: '0.78rem', color: 'var(--text-mid)', whiteSpace: 'nowrap' }}>{item.time}</span>

                </div>

              ))}

            </div>

          </div>



        </div>

      </main>

    </div>

  )

}



export default Dashboard 

