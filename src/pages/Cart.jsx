import { useEffect, useState } from 'react'
import CartCard from '../assets/Components/CartCard'

const Cart = () => {

     const [carts, setCart] = useState([])
    
        const fetchCart = () => {
            fetch("https://dummyjson.com/carts")
                .then((res) => {
                    return res.json()
                })
                .then((data) => {
                    setCart(data.carts)
                })
        }
    
        useEffect(() => {
            fetchCart()
        }, [])
  return (
     <div className='p-10'>
                <div className='grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                    {
                        carts.map((cart) => {
                            return (
                                <CartCard cart={cart} key={cart.id} />
                            )
                        })
                    }
                </div>
            </div>
  )
}

export default Cart