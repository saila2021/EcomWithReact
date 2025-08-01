import React, { use } from 'react'

import { useCart } from './stores/context/CartContext';

const UserCart = () => {

    const { cartItems, addToCart } = useCart();


    return (
        <div>
            {
                cartItems.map((item) => (
                    <div key={item.id} className="cart-section">
                        <div className="cart-image">
                            <img src={item.image} alt={item.model} />
                        </div>
                        <div className="cart-details">
                            <h3>{item.company} - {item.model}</h3>
                            <h2>Price: ${item.price}</h2>                            
                        </div>

                    </div>
                ))
            }
        </div>
    )
}

export default UserCart
