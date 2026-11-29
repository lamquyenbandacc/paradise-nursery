import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import AboutUs from './components/AboutUs.jsx'
import ProductList from './components/ProductList.jsx'
import CartItem from './components/CartItem.jsx'

function LandingPage() {
  return <><Navbar /><main id="main-content"><section className="hero">
    <div className="hero__content"><p className="eyebrow">Houseplants for your home</p><h1>Paradise<br />Nursery</h1><p>Find a plant for the light you have. Browse eighteen houseplants, from easy-going shelf plants to generous, leafy room companions.</p><Link className="button button--primary" to="/plants">Get Started</Link></div>
    <div className="hero__visual" role="img" aria-label="A gardener tending houseplants in a sunlit nursery" />
  </section><AboutUs /></main></>
}

function AppLayout() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Routes><Route path="/" element={<LandingPage />} /><Route path="/plants" element={<ProductList />} /><Route path="/cart" element={<CartItem />} /><Route path="*" element={<LandingPage />} /></Routes><footer className="site-footer"><div><strong>Paradise Nursery</strong></div><p>A little more life in every room.</p><small><Link to="/plants">Shop plants</Link> · <a href="./photo-credits.html">Photo credits</a></small></footer></>
}

export default function App() { return <HashRouter><AppLayout /></HashRouter> }
