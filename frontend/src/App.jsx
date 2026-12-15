import { useEffect, useState } from 'react'

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState({}) // { productId: quantity }
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  // Load products once, when the page opens
  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setProducts)
      .catch(() => setMessage('Could not load products. Is the backend running?'))
  }, [])

  function changeQuantity(id, change) {
    setMessage('')
    setCart((old) => {
      const quantity = Math.min((old[id] || 0) + change, 100)
      const next = { ...old, [id]: quantity }
      if (quantity <= 0) delete next[id]
      return next
    })
  }

  const cartItems = products.filter((p) => cart[p.id])
  const total = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0)

  async function placeOrder(event) {
    event.preventDefault()
    setSending(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          address,
          items: cartItems.map((p) => ({ productId: p.id, quantity: cart[p.id] })),
        }),
      })
      if (!res.ok) throw new Error()
      const order = await res.json()
      setMessage(`Order #${order.orderId} placed! Total ₹${order.total}`)
      setCart({})
      setName('')
      setAddress('')
    } catch {
      setMessage('Order failed. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="page">
      <h1>🛒 My Shop</h1>
      {message && <p className="message">{message}</p>}

      <div className="layout">
        <section className="products">
          {products.map((p) => (
            <div className="card" key={p.id}>
              <div className="emoji">{p.emoji}</div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <strong>₹{p.price}</strong>
              <button onClick={() => changeQuantity(p.id, 1)}>Add to cart</button>
            </div>
          ))}
        </section>

        <aside className="cart">
          <h2>Your cart</h2>
          {cartItems.length === 0 && <p>Cart is empty.</p>}
          {cartItems.map((p) => (
            <div className="row" key={p.id}>
              <span>{p.name}</span>
              <span>
                <button onClick={() => changeQuantity(p.id, -1)}>−</button>
                {cart[p.id]}
                <button onClick={() => changeQuantity(p.id, 1)}>+</button>
              </span>
            </div>
          ))}

          {cartItems.length > 0 && (
            <form onSubmit={placeOrder}>
              <h3>Total: ₹{total}</h3>
              <input placeholder="Your name" value={name} maxLength={100}
                     onChange={(e) => setName(e.target.value)} required />
              <textarea placeholder="Delivery address" value={address} maxLength={255}
                        onChange={(e) => setAddress(e.target.value)} required />
              <button disabled={sending}>{sending ? 'Placing…' : 'Place order'}</button>
            </form>
          )}
        </aside>
      </div>
    </div>
  )
}
