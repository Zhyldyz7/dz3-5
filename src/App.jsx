import './App.css'

function App() {
  const images = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  ]

  const products = [
    { id: 1, name: 'Wireless Headphones' },
    { id: 2, name: 'Smart Watch' },
    { id: 3, name: 'Coffee Grinder' },
    { id: 4, name: 'Sneakers' },
    { id: 5, name: 'Mechanical Keyboard' },
    { id: 6, name: 'Backpack' },
  ]

  const handleBuy = (product) => {
    console.log(product.id, product.name)
  }

  return (
    <div className="shop">
      <header className="shop__header">
        <h1 className="shop__title">Internet Shop</h1>
        <p className="shop__subtitle">Pick an item and press “Buy now”.</p>
      </header>

      <main className="shop__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            images={images}
            onBuy={handleBuy}
          />
        ))}
      </main>
    </div>
  )
}

function ProductCard({ product, images, onBuy }) {
  const image = images[Math.floor(Math.random() * images.length)]

  return (
    <article className="product">
      <img className="product__img" src={image} alt={product.name} />
      <div className="product__body">
        <h2 className="product__name">{product.name}</h2>
        <button className="product__btn" onClick={() => onBuy(product)}>
          Buy now
        </button>
      </div>
    </article>
  )
}

export default App
