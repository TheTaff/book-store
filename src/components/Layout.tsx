import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useShop } from '../shop/ShopProvider'

export function Layout() {
  const { cart } = useShop()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#content">К содержанию</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/">Полка</Link>
          <nav aria-label="Основное меню">
            <NavLink to="/" end>Каталог</NavLink>
            <NavLink to="/orders">Мои заказы</NavLink>
            <NavLink to="/cart">
              Корзина <span className="cart-count" aria-label={cart.totals.quantity + ' шт.'}>{cart.totals.quantity}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container main-content" id="content" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  )
}
