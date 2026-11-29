import { Link } from 'react-router-dom'

export default function AboutUs() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="about__mark" aria-hidden="true">PN</div>
      <div>
        <p className="eyebrow">About the nursery</p>
        <h2 id="about-title">Plants with room to grow.</h2>
        <p>At Paradise Nursery, we help you choose houseplants that fit your space. Our collection brings together low-light favourites, bold plants for bright rooms, and trailing greens for shelves. Browse each plant, compare its price, and put together a collection at your own pace.</p>
        <Link className="text-link" to="/plants">See the plant list</Link>
      </div>
    </section>
  )
}
