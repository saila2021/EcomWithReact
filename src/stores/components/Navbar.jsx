import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
const Navbar = () => {

    const { cartItems } = useCart();

    return (
        <>
            <div className='navSection'>
                <div className="title">
                    <h2>E-Mart</h2>
                </div>
                <div className="navSearch">
                    <input type="text" placeholder='Search....' />
                </div>
                <div className="user">
                    <div className="user-detail">signIn/signUp</div>
                    <Link to={"/cart"}>
                        <div className="cart">cart
                            <span>{cartItems.length}
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
            <div className="subMenu">
                <ul>
                    <Link to={"/mobiles"}>
                        <li>Mobiles</li>
                    </Link>
                    <Link to={"/computers"}>
                        <li>Computers</li>
                    </Link>
                    <Link to={"/furniture"}>
                        <li>Furniture</li>
                    </Link>
                    <Link to={"/watches"}>
                        <li>Watches</li>
                    </Link>
                    <Link to={"/menfashion"}>
                        <li>Men Fashion</li>
                    </Link>
                    <Link to={"/womenfashion"}>
                        <li>Women Fashion </li>
                    </Link>

                    <Link to={"/Ac"}>
                        <li>AC</li>
                    </Link>
                    <Link to={"/kitchen"}>
                        <li>Kitchen</li>
                    </Link>


                </ul>
            </div>
        </>
    )
}

export default Navbar
