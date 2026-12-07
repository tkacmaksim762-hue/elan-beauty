import { NavLink } from 'react-router'
import { NAV_LINKS } from '@/constants/routes'

export default function DesktopNav({ className = '' }) {
  return (
    <nav aria-label="Основна навігація" className={className}>
      <ul className="flex items-center gap-7 lg:gap-8 xl:gap-10">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end
              className={({ isActive }) =>
                `link-underline relative block py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 [--underline-offset:4px] hover:text-charcoal ${
                  isActive ? 'text-charcoal' : 'text-brown'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-rose"
                    />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
