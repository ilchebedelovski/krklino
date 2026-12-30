import { NavLink, Outlet } from 'react-router-dom'

import { siteConfig } from '../../shared/config/siteConfig'

export function RootLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Прескокни до главната содржина
      </a>

      <header className="shell-header">
        <div className="brand-lockup">
          <span className="brand-symbol" aria-hidden="true">К</span>
          <div>
            <p className="brand-mark">{siteConfig.name}</p>
            <p className="brand-tagline">{siteConfig.tagline}</p>
          </div>
        </div>
        <nav aria-label="Примарна навигација" className="shell-nav">
          <NavLink to="/">Преглед</NavLink>
          <NavLink to="/temi">Теми</NavLink>
          <NavLink to="/prebaruvanje">Пребарување</NavLink>
        </nav>
      </header>

      <main id="main-content" className="shell-main">
        <Outlet />
      </main>

      <footer className="shell-footer">
        <p>
          Статичка React апликација со содржина водена од репозиториум.
        </p>
      </footer>
    </div>
  )
}