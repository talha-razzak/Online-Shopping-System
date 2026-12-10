import { useMemo, useState } from 'react'
import { Search, ShoppingBag, Heart, Menu, X, Plus, Minus, Trash2, ArrowRight, SlidersHorizontal, Star, ShieldCheck, Truck, RotateCcw, Check, Instagram, Facebook } from 'lucide-react'
import { products } from './data/products'

const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)

export default function App() {
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('All')
  const [sort,setSort] = useState('featured')
  const [cart,setCart] = useState([])
  const [wishlist,setWishlist] = useState([])
  const [drawer,setDrawer] = useState('')
  const [mobileMenu,setMobileMenu] = useState(false)
  const [notice,setNotice] = useState('')
  const [checkoutDone,setCheckoutDone] = useState(false)
  const categories = ['All','Electronics','Fashion','Accessories','Home']
  const filtered = useMemo(() => {
    let list = products.filter(p => (category==='All'||p.category===category) && p.name.toLowerCase().includes(query.toLowerCase()))
    if(sort==='low') list.sort((a,b)=>a.price-b.price)
    if(sort==='high') list.sort((a,b)=>b.price-a.price)
    if(sort==='rating') list.sort((a,b)=>b.rating-a.rating)
    return list
  },[query,category,sort])
  const count = cart.reduce((s,p)=>s+p.qty,0)
  const total = cart.reduce((s,p)=>s+p.price*p.qty,0)
  const flash = msg => {setNotice(msg);setTimeout(()=>setNotice(''),2200)}
  const add = product => {setCart(old=>{const found=old.find(p=>p.id===product.id);return found?old.map(p=>p.id===product.id?{...p,qty:p.qty+1}:p):[...old,{...product,qty:1}]});flash('Added to your bag')}
  const changeQty = (id,delta) => setCart(old=>old.map(p=>p.id===id?{...p,qty:p.qty+delta}:p).filter(p=>p.qty>0))
  const toggleWish = id => setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  const close = () => setDrawer('')

  return <div className="site-shell">
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹1,999 <span>•</span> EASY 7-DAY RETURNS</div>
    <header className="header">
      <button className="icon-btn mobile-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu?<X/>:<Menu/>}</button>
      <a className="brand" href="#"><span className="brand-mark">S</span> SHOPZONE<span className="brand-dot">.</span></a>
      <nav className={mobileMenu?'nav open':'nav'}>
        <a href="#shop" onClick={()=>setMobileMenu(false)}>Shop</a><a href="#categories" onClick={()=>setMobileMenu(false)}>Collections</a><a href="#story" onClick={()=>setMobileMenu(false)}>Our story</a>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}} placeholder="Search products"/></label>
        <button className="icon-btn" onClick={()=>setDrawer('wishlist')} aria-label="Wishlist"><Heart/><span className="count">{wishlist.length}</span></button>
        <button className="icon-btn bag-button" onClick={()=>setDrawer('cart')} aria-label="Shopping bag"><ShoppingBag/><span className="count">{count}</span></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">THE SHOPZONE EDIT · 2026</p><h1>Everyday things.<br/><em>Exceptional</em> living.</h1><p className="hero-text">Thoughtfully picked essentials for the way you live, work and move. Good design, honest prices, no noise.</p><a className="primary-btn" href="#shop">Explore collection <ArrowRight size={17}/></a><div className="hero-proof"><span><b>4.8/5</b> customer rating</span><span className="proof-divider"></span><span><b>10k+</b> happy customers</span></div></div>
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=90" alt="Curated neutral fashion and lifestyle collection"/><div className="floating-note"><span className="note-line"></span><div><b>THE NEW STANDARD</b><small>Made for your everyday</small></div></div></div>
      </section>

      <section className="benefits"><div><Truck/><span><b>Free shipping</b><small>On orders above ₹1,999</small></span></div><div><ShieldCheck/><span><b>Secure checkout</b><small>Your details stay protected</small></span></div><div><RotateCcw/><span><b>Easy returns</b><small>7-day return window</small></span></div><div><Star/><span><b>Loved by customers</b><small>Quality that speaks</small></span></div></section>

      <section className="category-section" id="categories"><div className="section-heading"><div><p className="eyebrow">FIND YOUR SOMETHING</p><h2>Shop by category</h2></div><a href="#shop" className="text-link">View all <ArrowRight size={16}/></a></div><div className="category-grid">
        {[
          ['Electronics','https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=85','01'],
          ['Fashion','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85','02'],
          ['Accessories','https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=85','03'],
          ['Home','https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85','04']
        ].map(([name,img,num])=><button className="category-card" key={name} onClick={()=>{setCategory(name);document.getElementById('shop').scrollIntoView({behavior:'smooth'})}}><img src={img} alt=""/><span className="category-num">{num}</span><span className="category-name">{name}<ArrowRight size={18}/></span></button>)}
      </div></section>

      <section className="shop-section" id="shop"><div className="section-heading shop-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Curated for you</h2><p className="muted">Useful things. Beautifully made. Ready for your everyday.</p></div><div className="sort-wrap"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div></div>
        <div className="filter-row">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}<span className="result-count">{filtered.length} products</span></div>
        <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={wishlist.includes(p.id)?'wish-btn selected':'wish-btn'} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist"><Heart size={18} fill={wishlist.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>add(p)}>Add to bag <Plus size={16}/></button></div><div className="product-info"><div className="product-meta"><span>{p.category}</span><span className="rating"><Star size={12} fill="currentColor"/> {p.rating}</span></div><h3>{p.name}</h3><div className="price-row"><b>{money(p.price)}</b><del>{money(p.oldPrice)}</del><span className="save">{Math.round((1-p.price/p.oldPrice)*100)}% off</span></div></div></article>)}</div>
        {filtered.length===0&&<div className="empty-state"><Search/><h3>No products found</h3><p>Try another search or category.</p><button className="outline-btn" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}
      </section>

      <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85" alt="ShopZone curated store"/></div><div className="story-copy"><p className="eyebrow">A LITTLE ABOUT US</p><h2>Less scrolling.<br/><em>Better choosing.</em></h2><p>We believe shopping should feel simple. So we bring together useful, well-designed products that earn their place in your everyday life — with clear pricing and a smoother experience from discovery to delivery.</p><a href="#shop" className="text-link">Find your everyday essential <ArrowRight size={16}/></a></div></section>
      <section className="newsletter"><p className="eyebrow">THE GOOD MAIL</p><h2>A little something for your inbox.</h2><p>New drops, thoughtful finds and occasional offers. No clutter.</p><form onSubmit={e=>{e.preventDefault();flash('Thanks for subscribing!')}}><input type="email" placeholder="Your email address" required/><button type="submit">Join the list <ArrowRight size={16}/></button></form><small>By subscribing, you agree to receive ShopZone updates.</small></section>
    </main>
    <footer className="footer"><div className="footer-main"><div><a className="brand footer-brand" href="#"><span className="brand-mark">S</span> SHOPZONE<span className="brand-dot">.</span></a><p>Everyday essentials, thoughtfully selected.</p><div className="socials"><a href="#shop" aria-label="Instagram"><Instagram/></a><a href="#shop" aria-label="Facebook"><Facebook/></a></div></div><div><b>Explore</b><a href="#shop">All products</a><a href="#categories">Categories</a><a href="#story">Our story</a></div><div><b>Help</b><a href="#footer">Contact us</a><a href="#footer">Shipping & returns</a><a href="#footer">FAQs</a></div><div><b>Contact</b><span>hello@shopzone.example</span><span>Mon–Sat · 10 AM–6 PM</span></div></div><div className="footer-bottom"><span>© 2026 ShopZone. All rights reserved.</span><span>Made for everyday living.</span></div></footer>

    {notice&&<div className="toast"><Check size={17}/>{notice}</div>}
    {drawer&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><aside className="drawer"><div className="drawer-head"><div><p className="eyebrow">{drawer==='cart'?'YOUR SELECTION':'SAVED FOR LATER'}</p><h2>{drawer==='cart'?'Shopping bag':'Wishlist'}</h2></div><button className="icon-btn" onClick={close}><X/></button></div>
      {drawer==='cart'?<>{cart.length===0?<div className="drawer-empty"><ShoppingBag/><h3>Your bag is taking a break.</h3><p>Add something you love and it will show up here.</p><button className="primary-btn" onClick={close}>Continue shopping <ArrowRight size={16}/></button></div>:<><div className="cart-items">{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty"><button onClick={()=>changeQty(p.id,-1)}><Minus size={13}/></button><span>{p.qty}</span><button onClick={()=>changeQty(p.id,1)}><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>setCart(old=>old.filter(x=>x.id!==p.id))}><Trash2 size={16}/></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><small>Shipping and taxes calculated at checkout.</small><button className="primary-btn checkout-btn" onClick={()=>setDrawer('checkout')}>Continue to checkout <ArrowRight size={16}/></button></div></>}</>:drawer==='wishlist'?<div className="cart-items">{products.filter(p=>wishlist.includes(p.id)).map(p=><div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><button className="mini-link" onClick={()=>add(p)}>Add to bag</button></div><button className="remove-btn" onClick={()=>toggleWish(p.id)}><Trash2 size={16}/></button></div>)}{wishlist.length===0&&<div className="drawer-empty"><Heart/><h3>No saved items yet.</h3><p>Tap the heart on a product to save it here.</p></div>}</div>:<div className="checkout-form"><p className="muted">Demo checkout — no payment will be collected.</p>{checkoutDone?<div className="success-box"><Check/><h3>Order placed!</h3><p>This is a demo confirmation. Connect a backend and payment provider to accept real orders.</p></div>:<form onSubmit={e=>{e.preventDefault();setCheckoutDone(true);setCart([])}}><label>Full name<input required placeholder="Your name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Delivery address<textarea required placeholder="House / street / area"/></label><label>Phone number<input required type="tel" pattern="[0-9+ -]{10,15}" placeholder="10-digit mobile number"/></label><div className="checkout-total"><span>Order total</span><b>{money(total)}</b></div><button className="primary-btn checkout-btn" type="submit">Place demo order <ArrowRight size={16}/></button></form>}</div>}
    </aside></div>}
  </div>
}
