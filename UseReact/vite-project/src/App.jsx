import { useEffect } from 'react'
import { useState } from 'react'

function CartBadge({ cartCount }) {
  return (
    <h3>Cart Items: {cartCount}</h3>
  )
}

function Header({ cartCount }) {
  return (
    <header>
      <h1>My Shop</h1>
      <CartBadge cartCount={cartCount} />
    </header>
  )
}



function App() {
  const [cartCount, setCount] = useState(0)

  return (
    <>
    
      <Header cartCount={cartCount} />
      <p>Pen</p>
      <button onClick={() => setCount(cartCount + 1)}>
        Add to Cart
      </button>
    </>
  )
}

export default App
