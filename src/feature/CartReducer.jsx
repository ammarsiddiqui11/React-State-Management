import React from 'react'

export const totalProduct = (cart) =>{
    return cart.reduce((sum,product)=> sum + product.quantity,0)
}
export const totalPrice = (cart) => {
    return cart.reduce((total,product) => total + product.quantity*product.price,0)
}

const CartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const exists = state.find(p => p.id === action.product.id)
      if (exists) {
        return state.map(p =>
          p.id === action.product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      }
      return [...state, { ...action.product, quantity: 1 }]
    }

    case "REMOVE":
      return state.filter(p => p.id !== action.id)

    case "INCREASE":
      return state.map(p =>
        p.id === action.id ? { ...p, quantity: p.quantity + 1 } : p
      )

    case "DECREASE":
      return state.map(p =>
        p.id === action.id ? { ...p, quantity: Math.max(0, p.quantity - 1) } : p
      )

    default:
      return state
  }
}

export default CartReducer