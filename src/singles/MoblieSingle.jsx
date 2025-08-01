import React from 'react'
import { mobileData } from '../stores/data/mobiles'
import { useParams } from 'react-router-dom';
import Navbar from '../stores/components/Navbar';
import UserCart from '../UserCart';
import { useCart } from '../stores/context/CartContext';

const MoblieSingle = () => {

    const { id } = useParams();

    const { cartItems, addToCart } = useCart();    
    const Product = mobileData.find(item => item.id === id);

    if (!Product) {
        return <div>Product not found</div>;
    }

    return (
        <>
        <Navbar />
            <div className="ind-section">
                <div className="ind-image">
                    <img src={Product.image} alt={Product.model} />
                </div>
                <div className="ind-details space">
                    <div className="ind-company">
                        <h2>{Product.company}</h2>
                    </div>
                    <div className="ind-model space">
                        <h3>{Product.model}</h3>
                    </div>
                    <div className="ind-price space">
                        <h2>{'$ ' + Product.price}</h2>
                    </div>
                    <div className="ind-desc space">
                        <p>{Product.description}</p>
                    </div>
                    <button onClick={()=>addToCart(Product)}>Add to Cart</button>
                </div>
            </div>

        </>
    )
}

export default MoblieSingle
