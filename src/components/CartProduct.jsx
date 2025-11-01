import React, { useContext } from 'react'
import { CartContext } from '../feature/ContextProvider'

const CartProduct = ({ product }) => {
  const { cart, dispatch } = useContext(CartContext)

  const handleDecrease = (id) => {
    const item = cart.find(p => p.id === id)
    if (!item) return
    if (item.quantity > 1) {
      dispatch({ type: "DECREASE", id })
    } else {
      dispatch({ type: "REMOVE", id })
    }
  }

  const handleIncrease = (id) => {
    const item = cart.find(p => p.id === id)
    if (!item) return
    if (item.quantity < 10) {
      dispatch({ type: "INCREASE", id })
    }
    // don't remove item when it reaches max — just ignore further increases
  }

  const handleRemove = (id) => {
    dispatch({ type: "REMOVE", id })
  }

  return (
    <div className="flex items-center bg-white rounded-lg shadow p-4 mb-3">
  <img src={product.thumbnail} className="w-20 h-20 rounded-lg object-cover" />

  <div className="ml-4 flex-1">
    <h4 className="font-semibold text-gray-900">{product.title}</h4>
    <p className="text-gray-600 font-medium">${product.price}</p>

    <div className="flex items-center gap-2 mt-2">
      <button 
        onClick={() => handleDecrease(product.id)} 
        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
      >-</button>

      <span className="px-4 py-1 bg-gray-100 rounded font-semibold">
        {product.quantity}
      </span>

      <button 
        onClick={() => handleIncrease(product.id)} 
        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
      >+</button>
    </div>

    <button 
      onClick={() => handleRemove(product.id)} 
      className="text-red-500 hover:text-red-700 mt-2 inline-block text-sm"
    >
      🗑 Remove
    </button>
  </div>
</div>

  )
}

export default CartProduct