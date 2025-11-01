import React, { useContext } from 'react'
import { CartContext } from '../feature/ContextProvider'

const Product = ({product}) => {
    const {dispatch} = useContext(CartContext)
  return (
      <div className="mt-5">
  <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition p-4">
    <img className="rounded-lg w-full h-48 object-cover" src={product.thumbnail} alt={product.title} />

    <div className="mt-4">
      <h2 className="text-lg font-semibold text-gray-900">{product.title}</h2>
      <p className="text-blue-600 font-bold text-xl mb-2">$ {product.price}</p>

      <button 
        onClick={() => dispatch({ type: 'ADD', product })}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow transition"
      >
        🛒 Add to Cart
      </button>
    </div>
  </div>
</div>

  )
}

export default Product