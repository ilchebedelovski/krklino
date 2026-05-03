import { NavLink, Outlet } from 'react-router-dom'

import { siteConfig } from '../../shared/config/siteConfig'

export function RootLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Preskokni do glavnata sodrzina
      </a>

      <header className="shell-header">
        <div>
          <p className="eyebrow">{siteConfig.tagline}</p>
          <p className="brand-mark">{siteConfig.name}</p>
        </div>
        <nav aria-label="Primarna navigacija" className="shell-nav">
          <NavLink to="/">Pregled</NavLink>
          <span aria-disabled="true">Temi наскоро</span>
          <span aria-disabled="true">Prebaruvanje наскоро</span>
        </nav>
      </header>

      <main id="main-content" className="shell-main">
        <Outlet />
      </main>

      <footer className="shell-footer">
        <p>
          Pocetna konfiguracija za staticka React aplikacija so sodrzina vodena od
          repozitorium.
        </p>
      </footer>
    </div>
  )
}