import { useState, useEffect } from 'react'
import { useNavigate, NavLink, Link } from 'react-router-dom'
import '../global.css'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    bio: '',
    phone: '',
    address: '',
    avatar_url: '',
    date_of_birth: '',
  })
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (!token) { navigate('/login'); return }

    fetch('http://127.0.0.1:8000/auth/profile/', {
      headers: { Authorization: `Token ${token}` },
    })
      .then(res => {
        if (!res.ok) { navigate('/login'); return null }
        return res.json()
      })
      .then(data => {
        if (data) {
          setProfile(data)
          setForm({
            first_name: data.first_name || '',
            last_name: data.last_name || '',
            bio: data.bio || '',
            phone: data.phone || '',
            address: data.address || '',
            avatar_url: data.avatar_url || '',
            date_of_birth: data.date_of_birth || '',
          })
        }
        setLoading(false)
      })
      .catch(() => navigate('/login'))
  }, [navigate])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSuccess(false)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess(false)
    const token = localStorage.getItem('authToken')
    try {
      const res = await fetch('http://127.0.0.1:8000/auth/profile/', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.detail || 'Failed to save. Please try again.')
      } else {
        setProfile(prev => ({ ...prev, ...data }))
        setForm(prev => ({
          ...prev,
          first_name: data.first_name ?? prev.first_name,
          last_name: data.last_name ?? prev.last_name,
          bio: data.bio ?? prev.bio,
          phone: data.phone ?? prev.phone,
          address: data.address ?? prev.address,
          avatar_url: data.avatar_url ?? prev.avatar_url,
          date_of_birth: data.date_of_birth ?? prev.date_of_birth,
        }))
        setSuccess(true)
      }
    } catch {
      setError('Unable to reach server.')
    } finally {
      setSaving(false)
    }
  }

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
          <p style={{ color: 'var(--text-mid)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>Loading your profile...</p>
        </div>
      </div>
    )
  }

  const initials = `${form.first_name?.[0] || ''}${form.last_name?.[0] || ''}`.toUpperCase() || '✦'

  return (
    <div className="bg-wrapper">
      <nav className="navbar">
        <a href="/" className="navbar-brand">✦ Aphrodite</a>
        <ul className="navbar-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>Profile</NavLink></li>
          <li>
            <button onClick={handleLogout} style={{
              background: 'linear-gradient(135deg, var(--pink-main), var(--pink-deep))',
              color: 'white', border: 'none', borderRadius: '50px',
              padding: '0.5rem 1.4rem', fontSize: '0.9rem', fontWeight: 500,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              boxShadow: '0 3px 12px rgba(232,84,122,0.3)', transition: 'all 0.25s ease',
            }}>Sign Out</button>
          </li>
        </ul>
      </nav>

      <main style={{ padding: '2.5rem 3rem', maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div className="fade-up" style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.85), rgba(252,228,236,0.8))',
          backdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255,182,208,0.35)',
          borderRadius: '24px', padding: '2rem 2.5rem', marginBottom: '2rem',
          boxShadow: '0 8px 32px rgba(232,84,122,0.12)',
          display: 'flex', alignItems: 'center', gap: '1.5rem',
        }}>
          {/* Avatar */}
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: form.avatar_url ? `url(${form.avatar_url}) center/cover` : 'linear-gradient(135deg, var(--pink-main), var(--pink-deep))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem', fontWeight: 600, color: 'white',
            boxShadow: '0 4px 16px rgba(232,84,122,0.3)', flexShrink: 0,
            border: '3px solid white',
          }}>
            {!form.avatar_url && initials}
          </div>
          <div>
            <p style={{ fontSize: '0.82rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--pink-deep)', marginBottom: '0.3rem' }}>
              ✦ My Profile
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.9rem', color: 'var(--text-dark)', marginBottom: '0.3rem' }}>
              {form.first_name || form.last_name ? `${form.first_name} ${form.last_name}` : 'Your Profile'}
            </h1>
            <p style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }}>{profile?.email}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(255,182,208,0.35)',
            borderRadius: '24px', padding: '2rem 2.5rem',
            boxShadow: '0 4px 16px rgba(232,84,122,0.08)',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--text-dark)', marginBottom: '1.8rem' }}>
              ✏️ Edit Your Information
            </h3>

            {/* Name Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label>First Name</label>
                <input type="text" name="first_name" value={form.first_name} onChange={handleChange} placeholder="Ana" />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label>Last Name</label>
                <input type="text" name="last_name" value={form.last_name} onChange={handleChange} placeholder="Dela Cruz" />
              </div>
            </div>

            {/* Phone & DOB */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label>Phone Number</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+63 912 345 6789" />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label>Date of Birth</label>
                <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} />
              </div>
            </div>

            {/* Address */}
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>Address</label>
              <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="123 Beauty St, Makati City" />
            </div>

            {/* Bio */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Bio</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows={3}
                style={{
                  width: '100%', padding: '0.85rem 1.1rem',
                  border: '1.5px solid rgba(244,114,160,0.3)',
                  borderRadius: '14px', fontSize: '0.92rem',
                  fontFamily: "'DM Sans', sans-serif",
                  color: 'var(--text-dark)', background: 'rgba(255,255,255,0.85)',
                  outline: 'none', resize: 'vertical',
                  transition: 'border-color 0.2s ease',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--pink-main)'}
                onBlur={e => e.target.style.borderColor = 'rgba(244,114,160,0.3)'}
              />
            </div>

            {/* Email (read-only) */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Email Address <span style={{ color: 'var(--text-mid)', fontSize: '0.78rem' }}>(cannot be changed)</span></label>
              <input type="email" value={profile?.email || ''} readOnly
                style={{ background: 'rgba(244,114,160,0.06)', cursor: 'not-allowed', opacity: 0.7 }} />
            </div>

            {/* Status messages */}
            {error && (
              <p style={{ color: '#d32f2f', fontSize: '0.88rem', marginBottom: '1rem', background: 'rgba(211,47,47,0.06)', padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid rgba(211,47,47,0.15)' }}>
                ⚠️ {error}
              </p>
            )}
            {success && (
              <p style={{ color: '#2e7d32', fontSize: '0.88rem', marginBottom: '1rem', background: 'rgba(46,125,50,0.06)', padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid rgba(46,125,50,0.15)' }}>
                ✅ Profile saved successfully!
              </p>
            )}

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-primary" type="submit" disabled={saving} style={{ flex: 1 }}>
                {saving ? 'Saving...' : 'Save Changes ✦'}
              </button>
              <Link to="/dashboard" style={{ flex: 1, textDecoration: 'none' }}>
                <button className="btn-secondary" type="button" style={{ width: '100%', margin: 0 }}>
                  Back to Dashboard
                </button>
              </Link>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}

export default Profile