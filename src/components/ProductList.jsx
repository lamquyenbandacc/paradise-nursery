import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/CartSlice.jsx'
import { NavLink, Link } from 'react-router-dom'


function PlantCard({ plant }) {
  const dispatch = useDispatch()
  const inCart = useSelector((state) => state.cart.items.some((item) => item.id === plant.id))
  return (
    <article className="plant-card">
      <div className="plant-card__image-wrap"><img src={plant.image} alt={`${plant.name} houseplant`} loading="lazy" width="640" height="640" /></div>
      <div className="plant-card__body">
        <div><h3>{plant.name}</h3><p>{plant.detail}</p></div>
        <div className="plant-card__footer"><strong>${plant.price}</strong><button disabled={inCart} onClick={() => dispatch(addToCart(plant))}>{inCart ? 'Added' : 'Add to Cart'}</button></div>
      </div>
    </article>
  )
}

export default function ProductList() {
  return (
    <><Navbar /><main id="main-content" className="page-shell plants-page">
      <section className="page-intro">
        <p className="eyebrow">The plant list</p>
        <h1>Choose a plant for the room you have.</h1>
        <p className="page-intro__lede">Eighteen houseplants in three collections. Compare their character and price, then add your favourites to the cart.</p>
      </section>
      {categories.map((category) => (
        <section className="category" key={category.name} aria-labelledby={category.name.replaceAll(' ', '-').toLowerCase()}>
          <div className="category__heading"><div><p className="eyebrow">Collection</p><h2 id={category.name.replaceAll(' ', '-').toLowerCase()}>{category.name}</h2></div><p>{category.description}</p></div>
          <div className="plant-grid">{category.plants.map((plant) => <PlantCard key={plant.id} plant={plant} />)}</div>
        </section>
      ))}
    </main></>
  )
}

const image = (id) => `${import.meta.env.BASE_URL}images/${id}.webp`

export const categories = [
  {
    name: 'Low light',
    description: 'Patient plants for shelves, hallways, and rooms with a softer sun.',
    plants: [
      { id: 'zz-01', name: 'ZZ Plant', price: 28, image: image('zz-01'), detail: 'Glossy leaves with a forgiving watering rhythm.' },
      { id: 'zz-02', name: 'Cast Iron Plant', price: 34, image: image('zz-02'), detail: 'Deep green foliage for cooler corners.' },
      { id: 'zz-03', name: 'Snake Plant', price: 24, image: image('zz-03'), detail: 'Upright leaves and a quietly architectural shape.' },
      { id: 'zz-04', name: 'Chinese Evergreen', price: 31, image: image('zz-04'), detail: 'Patterned leaves that stay bright without fuss.' },
      { id: 'zz-05', name: 'Parlor Palm', price: 39, image: image('zz-05'), detail: 'Feathery fronds for a calm, leafy silhouette.' },
      { id: 'zz-06', name: 'Heartleaf Philodendron', price: 26, image: image('zz-06'), detail: 'Trailing heart-shaped leaves for a high shelf.' },
    ],
  },
  {
    name: 'Bright rooms',
    description: 'Sun-loving shapes that make a window feel like a living still life.',
    plants: [
      { id: 'br-01', name: 'Fiddle Leaf Fig', price: 58, image: image('br-01'), detail: 'Large sculptural leaves for an open, bright room.' },
      { id: 'br-02', name: 'Bird of Paradise', price: 72, image: image('br-02'), detail: 'Tall tropical leaves with a generous presence.' },
      { id: 'br-03', name: 'Rubber Tree', price: 46, image: image('br-03'), detail: 'Broad waxy leaves with a polished finish.' },
      { id: 'br-04', name: 'Calathea Orbifolia', price: 48, image: image('br-04'), detail: 'Silver-striped leaves that catch the morning light.' },
      { id: 'br-05', name: 'Alocasia Polly', price: 42, image: image('br-05'), detail: 'Arrow-shaped leaves with bright, graphic veins.' },
      { id: 'br-06', name: 'Monstera Deliciosa', price: 54, image: image('br-06'), detail: 'Fenestrated leaves for an unmistakable tropical note.' },
    ],
  },
  {
    name: 'Trailing plants',
    description: 'Cascading greens for bookcases, plant stands, and a little height.',
    plants: [
      { id: 'tr-01', name: 'String of Hearts', price: 32, image: image('tr-01'), detail: 'Fine vines dotted with small heart-shaped leaves.' },
      { id: 'tr-02', name: 'Golden Pothos', price: 22, image: image('tr-02'), detail: 'Heart-shaped leaves that cascade from a shelf.' },
      { id: 'tr-03', name: 'String of Pearls', price: 29, image: image('tr-03'), detail: 'Beaded stems with a sculptural, playful drop.' },
      { id: 'tr-04', name: 'Boston Fern', price: 36, image: image('tr-04'), detail: 'A full cloud of fronds for a softer room edge.' },
      { id: 'tr-05', name: 'Hoya Carnosa', price: 41, image: image('tr-05'), detail: 'Waxy leaves and long vines that reward patience.' },
      { id: 'tr-06', name: 'Dischidia Ruscifolia', price: 35, image: image('tr-06'), detail: 'Delicate trails for a small planter or hanging pot.' },
    ],
  },
]





export function Navbar() {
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


