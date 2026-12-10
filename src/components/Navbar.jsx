function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>SHOP<span>ZONE</span></h2>
      <div className="links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#categories">Categories</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="cart">🛒 Cart <span>{cartCount}</span></div>
    </nav>
  )
}

export default Navbar
