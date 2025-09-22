import React from "react"
import { useCart } from "../context/CartContext"
import CartItem from "./CartItem"

const Cart: React.FC = () => {
  const { state } = useCart()

  return (
    <div>
      <h2>Shopping Cart</h2>
      {state.itemCount === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {state.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <div>
            <h3>Total: ${state.total.toFixed(2)}</h3>
            <p>Items in cart: {state.itemCount}</p>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart