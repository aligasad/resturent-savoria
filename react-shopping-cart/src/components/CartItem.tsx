import React from "react"
import { useCart } from "../context/CartContext"
import { CartItem as CartItemType } from "../types"

interface CartItemProps {
  item: CartItemType
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { dispatch } = useCart()

  const handleRemove = () => {
    dispatch({ type: "REMOVE_ITEM", payload: item.id })
  }

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const quantity = parseInt(event.target.value, 10)
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity } })
  }

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>Price: ${item.price.toFixed(2)}</p>
        <input
          type="number"
          value={item.quantity}
          min="0"
          onChange={handleQuantityChange}
        />
        <button onClick={handleRemove}>Remove</button>
      </div>
    </div>
  )
}

export default CartItem