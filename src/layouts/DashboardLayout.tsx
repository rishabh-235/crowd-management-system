import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { useAppDispatch } from '../app/hooks'
import { baseApi } from '../app/api/baseApi'
import { clearCredentials } from '../features/auth/authSlice'
import { clearAuthSession } from '../features/auth/authSessionStorage'
import AlertsDrawer from '../features/alerts/components/AlertsDrawer'
import { APP_ROUTES } from '../lib/constants'
import '../styles/dashboard.css'

type IconName = 'overview' | 'entries' | 'calendar' | 'pin' | 'bell' | 'menu' | 'logout' | 'chevron' | 'close'

export function DashboardIcon({ name, size = 22 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.55, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  switch (name) {
    case 'overview': return <svg {...common}><path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5M9 21v-7h6v7"/></svg>
    case 'entries': return <svg {...common}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 8h8v8M16 8l-8 8"/></svg>
    case 'calendar': return <svg {...common}><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M4 9.5h16"/></svg>
    case 'pin': return <svg {...common}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>
    case 'bell': return <svg {...common}><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>
    case 'menu': return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    case 'logout': return <svg {...common}><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6"/></svg>
    case 'chevron': return <svg {...common}><path d="m7 10 5 5 5-5"/></svg>
    case 'close': return <svg {...common}><path d="m6 6 12 12M18 6 6 18"/></svg>
  }
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 34 38" fill="none" aria-hidden="true">
      <path d="M17 1.5C8.3 1.5 1.7 8 1.7 15.9c0 9.3 11.8 20.3 14.5 21.9.5.3 1.1-.1 1.1-.7v-9.5c0-.5-.3-.9-.8-1.1a10.2 10.2 0 0 1-6.6-9.6c0-5.7 4.6-10.3 10.3-10.3 1.6 0 3.1.4 4.5 1.1.5.2 1-.3.7-.8A9.1 9.1 0 0 0 17 1.5Z" fill="currentColor"/>
      <path d="M12.2 15.9a6.6 6.6 0 0 1 9.4 0m-12.4-3a10.8 10.8 0 0 1 15.4 0" stroke="#263233" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="16.9" cy="18.8" r="1.4" fill="#263233"/>
    </svg>
  )
}

export default function DashboardLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [alertsOpen, setAlertsOpen] = useState(false)
  const [sidebarCompact, setSidebarCompact] = useState(false)
  const [siteMenuOpen, setSiteMenuOpen] = useState(false)
  const [site, setSite] = useState('Avenue Mall')
  const [language, setLanguage] = useState<'En' | 'ع'>('En')
  const [dateMenuOpen, setDateMenuOpen] = useState(false)
  const [dateLabel, setDateLabel] = useState('Today')
  const isEntries = location.pathname.startsWith(APP_ROUTES.entries)

  function handleLogout() {
    clearAuthSession()
    dispatch(clearCredentials())
    dispatch(baseApi.util.resetApiState())
    navigate(APP_ROUTES.login, { replace: true })
  }

  return (
    <div className={`dashboard-app${sidebarCompact ? ' sidebar-compact' : ''}`}>
      <aside className="dashboard-sidebar">
        <svg className="sidebar-network" viewBox="0 0 240 1100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-25 480 80 615l128-30 60 95M-30 680l110-65 70 210 58-145M-20 970l100-355 145-240M-20 820l100-205 135 130M80 615l-70 145 145 65 60-145M10 760l-5 190 80-335 155 250M-5 950l150-125 95-120M-5 1040l150-215 110 190" />
          <path d="M0 550 210 585 240 410M0 880l85-265 155-95" />
        </svg>
        <div className="sidebar-topline">
          <Link className="brand" to={APP_ROUTES.overview} aria-label="Kloudspot dashboard home"><BrandMark /><span>kloudspot</span></Link>
          <button className="sidebar-toggle icon-button" onClick={() => setSidebarCompact((value) => !value)} aria-label="Toggle navigation width"><DashboardIcon name="menu" size={18} /></button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <Link to={APP_ROUTES.overview} className={`nav-item${!isEntries ? ' active' : ''}`} title="Overview"><DashboardIcon name="overview" /><span>Overview</span></Link>
          <Link to={APP_ROUTES.entries} className={`nav-item${isEntries ? ' active' : ''}`} title="Crowd Entries"><DashboardIcon name="entries" /><span>Crowd Entries</span></Link>
        </nav>

        <button className="logout-button" onClick={handleLogout}><DashboardIcon name="logout" size={19} /><span>Logout</span></button>
      </aside>

      <div className="dashboard-shell">
        <header className="dashboard-topbar">
          <div className="topbar-branding">
            <span className="product-name">Crowd Solutions</span>
            <span className="topbar-divider" />
            <div className="topbar-popover-wrap">
              <button className="site-button" onClick={() => setSiteMenuOpen((value) => !value)} aria-expanded={siteMenuOpen}>
                <DashboardIcon name="pin" size={18} /><span>{site}</span><DashboardIcon name="chevron" size={16} />
              </button>
              {siteMenuOpen && <div className="topbar-menu site-menu">{['Avenue Mall', 'City Center', 'North Gate'].map((name) => <button key={name} onClick={() => { setSite(name); setSiteMenuOpen(false) }}>{name}</button>)}</div>}
            </div>
          </div>

          <div className="topbar-actions">
            <button className="language-switch" onClick={() => setLanguage((value) => value === 'En' ? 'ع' : 'En')} aria-label="Change language"><span className={language === 'En' ? 'selected' : ''}>En</span><span className={language === 'ع' ? 'selected' : ''}>ع</span></button>
            <button className="header-icon-button notification-button" onClick={() => setAlertsOpen(true)} aria-label="Open alerts"><DashboardIcon name="bell" size={23} /><i /></button>
            <button className="user-avatar" aria-label="User profile" />
          </div>
        </header>

        <main className={`dashboard-main${isEntries ? ' entries-main' : ''}`}>
          <div className="page-toolbar">
            <h1>Overview</h1>
            <div className="topbar-popover-wrap date-popover-wrap">
              <button className="date-button" onClick={() => setDateMenuOpen((value) => !value)} aria-expanded={dateMenuOpen}><DashboardIcon name="calendar" size={19} /><span>{dateLabel}</span></button>
              {dateMenuOpen && <div className="topbar-menu date-menu">{['Today', 'Yesterday', 'Last 7 days', 'Last 30 days'].map((label) => <button key={label} onClick={() => { setDateLabel(label); setDateMenuOpen(false) }}>{label}</button>)}</div>}
            </div>
          </div>
          <Outlet />
        </main>
      </div>

      {alertsOpen && <AlertsDrawer onClose={() => setAlertsOpen(false)} />}
    </div>
  )
}
