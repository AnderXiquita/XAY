'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useProfileInitial } from '@/lib/useProfileInitial'
import { useFavorites } from '@/components/favorites/FavoritesProvider'
import { useCart } from '@/components/cart/CartProvider'

export default function BottomNav() {
  const pathname = usePathname()
  const initial = useProfileInitial()
  const favoritesCount = useFavorites().ids.length
  const cartCount = useCart().cart.count
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    function onScroll() {
      if (ticking.current) return
      ticking.current = true

      requestAnimationFrame(() => {
        const currentY = window.scrollY
        const diff = currentY - lastScrollY.current

        if (diff > 6) {
          setVisible(false)
        } else if (diff < -6) {
          setVisible(true)
        }

        lastScrollY.current = currentY
        ticking.current = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // para que la barra del botón en el detalle se mueva junto con esta
  useEffect(() => {
    document.documentElement.dataset.bottomNav = visible ? 'visible' : 'hidden'
  }, [visible])

  useEffect(() => () => {
    delete document.documentElement.dataset.bottomNav
  }, [])

  const isHome = pathname === '/'
  const isFavoritos = pathname === '/favoritos'
  const isCarrito = pathname === '/carrito'
  const isCuenta = ['/cuenta', '/ingresar', '/registro', '/bienvenida'].some((p) => pathname.startsWith(p))

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t"
      style={{
        backgroundColor: 'rgba(var(--color-bg-rgb), 0.95)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderColor: 'var(--color-border)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 300ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div className="flex items-center justify-around h-16">
        <NavItem href="/" isActive={isHome} badge={undefined}>
          <HomeIcon active={isHome} />
        </NavItem>
        <NavItem href="/favoritos" isActive={isFavoritos} badge={favoritesCount}>
          <HeartIcon active={isFavoritos} />
        </NavItem>
        <NavItem href="/carrito" isActive={isCarrito} badge={cartCount}>
          <CartIcon active={isCarrito} />
        </NavItem>
        <NavItem href="/cuenta" isActive={isCuenta} badge={undefined}>
          {initial ? <InitialBadge initial={initial} active={isCuenta} /> : <UserIcon active={isCuenta} />}
        </NavItem>
      </div>
    </nav>
  )
}

function NavItem({
  href,
  isActive,
  badge,
  children,
}: {
  href: string
  isActive?: boolean
  badge?: number
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className="relative flex items-center justify-center"
      style={{ minWidth: '64px', minHeight: '48px' }}
    >
      <div className="relative">
        {children}
        {badge !== undefined && badge > 0 && (
          <span
            className="absolute -top-1.5 -right-2.5 flex items-center justify-center rounded-full pointer-events-none"
            style={{
              width: '16px',
              height: '16px',
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-text-inverse)',
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              fontWeight: 500,
            }}
          >
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </div>
    </Link>
  )
}

/* Íconos — strokeWidth 2.2 cuando activo, 1.5 normal. Color más oscuro cuando activo. */

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
      strokeWidth={active ? 2.2 : 1.5}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'stroke 200ms ease, stroke-width 200ms ease' }}
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function HeartIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
      strokeWidth={active ? 2.2 : 1.5}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'stroke 200ms ease, stroke-width 200ms ease' }}
    >
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  )
}

function CartIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
      strokeWidth={active ? 2.2 : 1.5}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'stroke 200ms ease, stroke-width 200ms ease' }}
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function UserIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
      strokeWidth={active ? 2.2 : 1.5}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'stroke 200ms ease, stroke-width 200ms ease' }}
    >
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function InitialBadge({ initial, active }: { initial: string; active: boolean }) {
  return (
    <span
      className="flex items-center justify-center rounded-full"
      style={{
        width: '26px',
        height: '26px',
        backgroundColor: 'var(--color-text-primary)',
        color: 'var(--color-text-inverse)',
        fontSize: '0.75rem',
        fontWeight: 600,
        boxShadow: active ? '0 0 0 2px var(--color-bg), 0 0 0 3.5px var(--color-text-primary)' : undefined,
        transition: 'box-shadow 200ms ease',
      }}
    >
      {initial}
    </span>
  )
}
