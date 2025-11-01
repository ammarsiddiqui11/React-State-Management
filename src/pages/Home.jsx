import React, { useState } from 'react'
import Data from '../../Data.json'
import Product from '../components/Product'
const Home = () => {
    const [products,setProducts] = useState(Data.products)
  return ( 
    <div>
        <div className='flex flex-wrap justify-between gap-2'>
            {
          products.map((product) => (
                <Product product={product} key={product.id}/>
          ))  
        }
        </div>
    </div>
  )
}

export default Home