import React, { useContext } from 'react'
import { BsCart } from 'react-icons/bs'
import { Link } from 'react-router-dom'
import { CartContext } from '../feature/ContextProvider'
const Navbar = () => {
    const {cart} = useContext(CartContext)
  return (
    <div>
        <nav className='flex justify-between px-2 py-2 font-medium text-amber-50 bg-amber-300'>
            <Link to='/'>shop</Link>
            <Link to='/cart'><BsCart/>{cart.length}</Link>
        </nav>
    </div>
  )
}

export default Navbar