import { toast } from "react-toastify"
import { useCart } from "../lib/cart-context"
import { db } from "../lib/firebase"
import { collection, addDoc, Timestamp } from "firebase/firestore"

export default function CheckoutButton() {
  const { state, dispatch } = useCart()

  const handleCheckout = async () => {
    if (state.items.length === 0) {
      alert("Cart is empty!")
      return
    }

    try {
      // Save order to Firestore------------------------------
      await addDoc(collection(db, "orders"), {
        items: state.items,
        total: state.total,
        itemCount: state.itemCount,
        createdAt: Timestamp.now(),
        status: "pending",
      })
      dispatch({ type: "CLEAR_CART" })
      toast.success("Order placed successfully!")
    } catch (error) {
      toast.error("Order failed: " + (error as Error).message)
    }
  }

  return (
    <button onClick={handleCheckout} disabled={state.items.length === 0}>
      Checkout
    </button>
  )
}