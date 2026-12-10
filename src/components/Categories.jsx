const categories = [
  { name: 'Electronics', description: 'Latest gadgets and devices' },
  { name: 'Clothing', description: 'Fashion for everyone' },
  { name: 'Footwear', description: 'Step into style' },
  { name: 'Accessories', description: 'Complete your look' },
]

function Categories() {
  return (
    <section id="categories">
      <h2>Shop By Category</h2>
      <div className="category-container">
        {categories.map((category) => (
          <div className="category" key={category.name}>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categories
