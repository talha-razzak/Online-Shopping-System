import { useEffect, useMemo, useState } from 'react'
import products from './data/products'

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`
const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    truck: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="17.5" cy="18" r="1.5"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
  }
  return <svg {...common}>{paths[name] || null}</svg>
}

function App() {
  const [cart, setCart] = useState(() => readStorage('shopzone-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('shopzone-wishlist', []))
  const [activeCategory, setActiveCategory] = useState('All')
  const [showWishlistOnly, setShowWishlistOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [cartOpen, setCartOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [toast, setToast] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => localStorage.setItem('shopzone-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('shopzone-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    document.body.style.overflow = cartOpen || quickView || checkoutOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen, quickView, checkoutOpen])

  const categories = ['All', 'Electronics', 'Clothing', 'Footwear', 'Accessories']
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => (activeCategory === 'All' || p.category === activeCategory) && (!showWishlistOnly || wishlist.includes(p.id)) && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.toLowerCase().trim()))
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [activeCategory, search, sort, showWishlistOnly, wishlist])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99
  const total = subtotal + shipping

  function notify(message) { setToast(message) }
  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      return found ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...current, { ...product, qty: 1 }]
    })
    notify(`${product.short || product.name} added to your bag`)
  }
  function updateQty(id, amount) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item).filter((item) => item.qty > 0))
  }
  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id))
    notify('Item removed from your bag')
  }
  function toggleWishlist(product) {
    const exists = wishlist.includes(product.id)
    setWishlist((current) => exists ? current.filter((id) => id !== product.id) : [...current, product.id])
    notify(exists ? 'Removed from wishlist' : 'Saved to your wishlist')
  }
  function scrollToProducts() {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenu(false)
  }
  function placeOrder(event) {
    event.preventDefault()
    setOrderPlaced(true)
    setCart([])
    localStorage.removeItem('shopzone-cart')
  }

  return (
    <div className="site-shell">
      <div className="announcement"><span className="announcement-dot" /> FIRST ORDER? GET 10% OFF WITH CODE <b>WELCOME10</b><span className="announcement-side">FREE SHIPPING ON ORDERS ABOVE ₹1,999</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Shopzone home">SHOP<span>ZONE</span><i>.</i></a>
        <nav className={`main-nav ${mobileMenu ? 'is-open' : ''}`}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#products" onClick={() => setMobileMenu(false)}>Shop</a>
          <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
          <a href="#story" onClick={() => setMobileMenu(false)}>Our story</a>
        </nav>
        <div className="header-actions">
          <label className="header-search"><Icon name="search" size={18}/><input value={search} onChange={(e) => { setSearch(e.target.value); scrollToProducts() }} placeholder="Search products" aria-label="Search products" /></label>
          <button className="icon-button wishlist-header" onClick={() => { setActiveCategory('All'); setSearch(''); setShowWishlistOnly(true); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); notify(`${wishlist.length} saved item${wishlist.length === 1 ? '' : 's'}`) }} aria-label="Wishlist"><Icon name="heart"/><span className="tiny-count">{wishlist.length}</span></button>
          <button className="bag-button" onClick={() => setCartOpen(true)}><Icon name="bag"/><span>Bag</span><b>{cartCount}</b></button>
          <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Icon name={mobileMenu ? 'close' : 'menu'}/></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-backdrop" />
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> THE NEW WAY TO SHOP</p>
            <h1>Find your<br/><em>everyday</em> upgrade.</h1>
            <p className="hero-description">Good finds. Better prices. A little something for every version of you.</p>
            <div className="hero-ctas"><button className="primary-button" onClick={scrollToProducts}>Explore collection <Icon name="arrow" size={18}/></button><a className="text-link" href="#story">Discover SHOPZONE <span>↗</span></a></div>
            <div className="hero-proof"><div className="proof-avatars"><span>R</span><span>A</span><span>M</span><span>+</span></div><p><b>2,400+</b> happy shoppers<br/><small>and counting</small></p></div>
          </div>
          <div className="hero-visual"><div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1500&q=90" alt="Modern curated retail store"/><div className="image-shade"/></div><div className="hero-floating-card"><span className="floating-star">✳</span><div><b>Curated for you</b><small>Fresh picks. Every day.</small></div></div><div className="hero-vertical">STYLE · TECH · EVERYDAY</div></div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="benefit-strip" aria-label="Shopping benefits">
          <div><Icon name="truck"/><span><b>Free shipping</b><small>On orders over ₹1,999</small></span></div>
          <div><Icon name="shield"/><span><b>Secure checkout</b><small>Your details stay protected</small></span></div>
          <div><Icon name="check"/><span><b>Quality picks</b><small>Selected with care</small></span></div>
          <div><Icon name="heart"/><span><b>Made for you</b><small>Everyday essentials</small></span></div>
        </section>

        <section className="category-section section-wrap" id="categories">
          <div className="section-heading"><div><p className="eyebrow">A LITTLE BIT OF EVERYTHING</p><h2>Explore the <em>edit.</em></h2></div><p className="section-note">The good stuff, all in one place.<br/>Find what feels like you.</p></div>
          <div className="category-grid">
            {[
              { name: 'Electronics', count: 'Tech that moves you', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85', number: '01' },
              { name: 'Clothing', count: 'Wear your own story', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85', number: '02' },
              { name: 'Footwear', count: 'Make every step count', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', number: '03' },
              { name: 'Accessories', count: 'The finishing touch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', number: '04' },
            ].map((category) => <button className="category-tile" key={category.name} onClick={() => { setActiveCategory(category.name); scrollToProducts() }}><img src={category.image} alt=""/><span className="category-overlay"/><span className="category-number">{category.number}</span><span className="category-info"><b>{category.name}</b><small>{category.count}</small></span><span className="category-arrow"><Icon name="arrow" size={18}/></span></button>)}
          </div>
        </section>

        <section className="products-section section-wrap" id="products">
          <div className="section-heading products-heading"><div><p className="eyebrow">THE SHOPZONE SELECTION</p><h2>Good things. <em>Great finds.</em></h2></div><p className="section-note">Thoughtful picks for your everyday.<br/>No fuss, just the good stuff.</p></div>
          <div className="shop-toolbar"><div className="filter-pills">{showWishlistOnly && <button className="filter-pill active" onClick={() => setShowWishlistOnly(false)}>♥ Wishlist ×</button>}{categories.map((category) => <button key={category} className={activeCategory === category ? 'filter-pill active' : 'filter-pill'} onClick={() => { setShowWishlistOnly(false); setActiveCategory(category) }}>{category}</button>)}</div><label className="sort-select">Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
          <div className="product-grid">
            {filteredProducts.map((product, index) => <article className="product-card" key={product.id} style={{ '--card-index': index }}>
              <div className="product-image-wrap" onClick={() => setQuickView(product)} role="button" tabIndex="0" onKeyDown={(e) => e.key === 'Enter' && setQuickView(product)} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy"/>{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`wish-button ${wishlist.includes(product.id) ? 'selected' : ''}`} onClick={(e) => { e.stopPropagation(); toggleWishlist(product) }} aria-label="Toggle wishlist"><Icon name="heart" size={18}/></button><span className="quick-view-hint">Quick view <Icon name="arrow" size={15}/></span></div>
              <div className="product-info"><div className="product-brand-row"><span>{product.brand}</span><span className="rating"><Icon name="star" size={12}/>{product.rating}</span></div><h3>{product.name}</h3><div className="price-row"><b>{money(product.price)}</b>{product.oldPrice && <del>{money(product.oldPrice)}</del>}<button className="add-icon" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Icon name="plus" size={18}/></button></div></div>
            </article>)}
          </div>
          {filteredProducts.length === 0 && <div className="empty-search"><span>⌕</span><h3>No finds this time.</h3><p>Try another search or choose a different category.</p><button className="outline-button" onClick={() => { setSearch(''); setActiveCategory('All'); setShowWishlistOnly(false) }}>Clear filters</button></div>}
          <div className="products-footnote">SHOWING {filteredProducts.length} OF {products.length} SELECTED FINDS <span>·</span> MORE GOOD THINGS COMING SOON</div>
        </section>

        <section className="promo-banner section-wrap" id="story"><div className="promo-copy"><p className="eyebrow">A BETTER KIND OF EVERYDAY</p><h2>Less scrolling.<br/><em>More discovering.</em></h2><p>We believe shopping should feel simple. So we bring together useful, good-looking finds that make everyday life a little better.</p><button className="light-button" onClick={scrollToProducts}>Find your next favourite <Icon name="arrow" size={18}/></button></div><div className="promo-image"><img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=85" alt="Curated fashion and lifestyle store"/></div><div className="promo-stamp">THE<br/>GOOD<br/>EDIT<span>✳</span></div></section>

        <section className="newsletter section-wrap"><div><p className="eyebrow">A NOTE FROM US</p><h2>Good things land<br/><em>in your inbox.</em></h2></div><form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); notify('You’re on the list. Thanks for joining!'); e.currentTarget.reset() }}><label htmlFor="newsletter-email">Get updates on new drops, fresh finds and little surprises.</label><div><input id="newsletter-email" type="email" placeholder="Your email address" required/><button type="submit" aria-label="Subscribe"><Icon name="arrow"/></button></div><small>No spam. Just the good stuff.</small></form></section>
      </main>

      <footer className="site-footer"><div className="footer-top"><div><a className="brand footer-brand" href="#home">SHOP<span>ZONE</span><i>.</i></a><p>Good finds for your everyday.</p></div><div className="footer-links"><a href="#home">Home</a><a href="#products">Shop all</a><a href="#categories">Categories</a><a href="#story">Our story</a></div><div className="footer-social"><span>FOLLOW THE FINDS</span><div><a href="#contact" aria-label="Instagram">ig</a><a href="#contact" aria-label="Pinterest">p</a><a href="#contact" aria-label="Facebook">f</a></div></div></div><div className="footer-bottom"><span>© 2026 SHOPZONE. ALL RIGHTS RESERVED.</span><span>MADE FOR THE EVERYDAY <b>✳</b></span><span>DEMO STOREFRONT · INDIA</span></div></footer>

      {toast && <div className="toast"><span className="toast-check"><Icon name="check" size={16}/></span>{toast}</div>}

      {cartOpen && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setCartOpen(false)}><aside className="cart-drawer"><div className="drawer-header"><div><p className="eyebrow">YOUR PICKS</p><h2>Your bag <span>({cartCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><Icon name="close"/></button></div>{cart.length === 0 ? <div className="empty-cart"><div className="empty-bag"><Icon name="bag" size={32}/></div><h3>Your bag is taking a break.</h3><p>Find something you love and it’ll show up here.</p><button className="primary-button" onClick={() => { setCartOpen(false); scrollToProducts() }}>Explore products <Icon name="arrow" size={18}/></button></div> : <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span>{item.brand}</span><h3>{item.name}</h3><b>{money(item.price)}</b><div className="quantity-control"><button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity"><Icon name="minus" size={13}/></button><span>{item.qty}</span><button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity"><Icon name="plus" size={13}/></button></div></div><button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><Icon name="trash" size={17}/></button></div>)}</div><div className="cart-summary"><p><span>Subtotal</span><b>{money(subtotal)}</b></p><p><span>Shipping</span><b>{shipping === 0 ? 'FREE' : money(shipping)}</b></p>{subtotal > 0 && subtotal < 1999 && <small className="shipping-hint">Add {money(1999 - subtotal)} more for free shipping.</small>}<div className="summary-total"><span>Total</span><b>{money(total)}</b></div><button className="primary-button checkout-button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); setOrderPlaced(false) }}>Continue to checkout <Icon name="arrow" size={18}/></button><div className="secure-note"><Icon name="shield" size={14}/> Secure demo checkout</div></div></>}</aside></div>}

      {quickView && <div className="modal-backdrop quick-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setQuickView(null)}><div className="quick-modal"><button className="icon-button quick-close" onClick={() => setQuickView(null)} aria-label="Close preview"><Icon name="close"/></button><div className="quick-image"><img src={quickView.image} alt={quickView.name}/></div><div className="quick-info"><p className="eyebrow">{quickView.category} · {quickView.brand}</p><h2>{quickView.name}</h2><div className="quick-rating"><Icon name="star" size={15}/>{quickView.rating} <span>({quickView.reviews} reviews)</span></div><div className="quick-price">{money(quickView.price)} <del>{money(quickView.oldPrice)}</del></div><p className="quick-description">{quickView.description}</p><div className="quick-perks"><span><Icon name="truck" size={16}/> Free shipping over ₹1,999</span><span><Icon name="shield" size={16}/> Secure checkout</span></div><button className="primary-button full-button" onClick={() => { addToCart(quickView); setQuickView(null); setCartOpen(true) }}>Add to bag <Icon name="bag" size={17}/></button><button className="quick-wish" onClick={() => toggleWishlist(quickView)}><Icon name="heart" size={17}/>{wishlist.includes(quickView.id) ? 'Remove from wishlist' : 'Add to wishlist'}</button></div></div></div>}

      {checkoutOpen && <div className="modal-backdrop checkout-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setCheckoutOpen(false)}><div className="checkout-modal"><button className="icon-button checkout-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><Icon name="close"/></button>{orderPlaced ? <div className="order-success"><div className="success-icon"><Icon name="check" size={32}/></div><p className="eyebrow">ORDER CONFIRMED</p><h2>You're all set.</h2><p>Your demo order has been placed successfully. No payment was processed.</p><button className="primary-button" onClick={() => { setCheckoutOpen(false); setOrderPlaced(false); scrollToProducts() }}>Continue shopping <Icon name="arrow" size={18}/></button></div> : <><div className="checkout-heading"><p className="eyebrow">ALMOST YOURS</p><h2>Checkout</h2><p>This is a frontend demo checkout. It does not process real payments.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h3>Delivery details</h3><div className="form-row"><label>Full name<input required placeholder="Your name"/></label><label>Phone number<input required type="tel" pattern="[0-9+ -]{10,15}" placeholder="10-digit mobile number"/></label></div><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>Delivery address<textarea required rows="3" placeholder="House no., street, area"/></label><div className="form-row"><label>City<input required placeholder="City"/></label><label>PIN code<input required inputMode="numeric" pattern="[0-9]{6}" placeholder="6-digit PIN"/></label></div><h3 className="payment-title">Payment method</h3><label className="payment-option"><input type="radio" name="payment" defaultChecked/> <span><b>Cash on Delivery</b><small>Demo option · no payment is collected</small></span></label><button className="primary-button full-button" type="submit">Place demo order · {money(total)} <Icon name="arrow" size={18}/></button></form><div className="checkout-summary"><h3>Order summary</h3>{cart.map((item) => <div className="checkout-line" key={item.id}><span>{item.name} × {item.qty}</span><b>{money(item.price * item.qty)}</b></div>)}<div className="checkout-line"><span>Shipping</span><b>{shipping === 0 ? 'FREE' : money(shipping)}</b></div><div className="summary-total"><span>Total</span><b>{money(total)}</b></div></div></div></>}</div></div>}
    </div>
  )
}

export default App
