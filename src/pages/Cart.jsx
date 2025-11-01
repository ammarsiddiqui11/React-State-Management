import React, { useContext } from 'react'
import { CartContext } from '../feature/ContextProvider'
import CartProduct from '../components/CartProduct'
import { totalPrice, totalProduct } from '../feature/CartReducer'

const Cart = () => {
    const { cart } = useContext(CartContext)
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-8'>
                    {cart.map((product) => (
                        <CartProduct product={product} key={product.id} />
                    ))}
                </div>
                <div className='col-4'>
                    <div className="bg-white rounded-xl shadow p-5 sticky top-5">
                        <h3 className="text-xl font-bold mb-3">🛍 Cart Summary</h3>

                        <p className="text-gray-700 text-lg">Items: <span className="font-bold">{totalProduct(cart)}</span></p>
                        <p className="text-gray-700 text-lg mb-4">Total: <span className="font-bold">$ {totalPrice(cart)}</span></p>

                        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg shadow-lg transition">
                            ✅ Checkout
                        </button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Cart