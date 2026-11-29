import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { updateQuantity, removeItem } from '../redux/CartSlice.jsx'
import { Navbar } from './ProductList.jsx'

const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

export function CartRow({ item }) {
  const dispatch = useDispatch()
  return (
    <article className="cart-item" aria-label={item.name}>
      <img className="cart-item__image cart-item-image" src={item.image} alt={`${item.name} houseplant`} width="100" height="100" />
      <div className="cart-item__details"><h2 className="cart-item__name cart-item-name">{item.name}</h2><p>{item.category}</p><strong className="cart-item__unit-price cart-item-cost">{money(item.price)} each</strong></div>
      <div className="quantity" aria-label={`Quantity for ${item.name}`}>
        <button onClick={() => item.quantity === 1 ? dispatch(removeItem(item.id)) : dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} aria-label={`Decrease ${item.name}`}>−</button>
        <span aria-live="polite">{item.quantity}</span>
        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} aria-label={`Increase ${item.name}`}>+</button>
      </div>
      <strong className="cart-item__total" aria-label={`${item.name} total`}>{money(item.price * item.quantity)}</strong>
      <button className="remove-button" aria-label={`Delete ${item.name}`} onClick={() => dispatch(removeItem(item.id))}>Delete</button>
    </article>
  )
}

export default function CartItem() {
  const items = useSelector((state) => state.cart.items)
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalCost = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return <><Navbar /><main id="main-content" className="page-shell cart-page">
    <section className="page-intro page-intro--compact"><p className="eyebrow">Your shopping cart</p><h1>Your next green corner.</h1><p className="page-intro__lede" aria-live="polite">Total number of plants: <strong>{totalQuantity}</strong></p></section>
    {items.length ? <>
      <section className="cart-list" aria-label="Shopping cart items">{items.map((item) => <CartRow key={item.id} item={item} />)}</section>
      <section className="cart-summary" aria-label="Cart totals">
        <div><p className="eyebrow">Total cost</p><h2 aria-live="polite">{money(totalCost)}</h2><p>{totalQuantity} {totalQuantity === 1 ? 'plant' : 'plants'} in your cart</p></div>
        <div className="cart-actions"><button className="button button--primary" onClick={() => setCheckoutMessage('Coming Soon — checkout is not available yet.')}>Checkout</button><Link className="button button--quiet" to="/plants">Continue Shopping</Link></div>
      </section>
      {checkoutMessage && <p className="checkout-message" role="status">{checkoutMessage}</p>}
    </> : <div className="empty-cart"><p>Your cart is empty.</p><Link className="button button--primary" to="/plants">Continue Shopping</Link></div>}
  </main></>
}


