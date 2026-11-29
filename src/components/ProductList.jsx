import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/CartSlice.jsx'
import { categories } from '../data/plants.js'
import Navbar from './Navbar.jsx'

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
