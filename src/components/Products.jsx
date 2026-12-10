import products from '../data/products'

function Products({ addToCart }) {
  return (
    <section id="products">
      <h2>Featured Products</h2>
      <div className="product-container">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-image">{product.emoji}</div>
            <h3>{product.name}</h3>
            <p>{product.brand}</p>
            <h3>₹{product.price.toLocaleString('en-IN')}</h3>
            <button onClick={() => addToCart(product.name)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products
