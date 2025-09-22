import React from "react"
import { useCart } from "../context/CartContext"
import Product from "./Product"

const ProductList: React.FC = () => {
  const { dispatch } = useCart()

  const products = [
    { id: 1, name: "Pizza", price: 10, image: "pizza.jpg", category: "Food" },
    { id: 2, name: "Burger", price: 8, image: "burger.jpg", category: "Food" },
    { id: 3, name: "Soda", price: 2, image: "soda.jpg", category: "Beverage" },
  ]

  const addToCart = (product) => {
    dispatch({ type: "ADD_ITEM", payload: product })
  }

  return (
    <div>
      <h2>Product List</h2>
      <div className="product-list">
        {products.map((product) => (
          <Product key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  )
}

export default ProductList