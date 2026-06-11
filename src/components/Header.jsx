import { navigationLinks } from '../data/navigation.js'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-red-500/10 bg-[#09090b]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link className="text-lg font-black tracking-wide text-white" to="/">
          Muscab<span className="text-red-500">.</span>
        </Link>

        <div className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-wide text-zinc-300 lg:flex">
          {navigationLinks.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
              key={link.href}
              to={link.href}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <Link
          className="portfolio-btn btn-pulse min-h-10 px-5 py-2.5 text-sm"
          to="/contact"
        >
          Hire Me
        </Link>
      </nav>
    </header>
  )
}

export default Header
