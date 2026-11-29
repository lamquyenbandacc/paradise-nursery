import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const count = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0))
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Paradise Nursery home"><svg aria-hidden="true" width="32" height="36" viewBox="0 0 32 36" fill="none"><path d="M27 3C9 3 3 10 4 20c1 7 8 10 14 7 8-4 10-15 9-24Z" fill="currentColor"/><path d="M5 34C6 23 13 13 23 7" stroke="currentColor" strokeWidth="2"/></svg><span>Paradise<br />Nursery</span></Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink className="cart-link" to="/cart"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 3h3l3 12h12l2-9H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="19" cy="20" r="1.5"/></svg>Cart <span className="cart-count" aria-label={`${count} items in cart`}>{count}</span></NavLink>
      </nav>
    </header>
  )
}
