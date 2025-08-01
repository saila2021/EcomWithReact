import React, { useState } from 'react'
import { mobileData } from '../data/mobiles'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';


const MobilePage = () => {

    const [selectedProduct, setSelectedProduct] = useState([]);
    

    const filteredProducts = selectedProduct.length === 0 ? mobileData
        : mobileData.filter(item => selectedProduct.includes(item.id));
    console.log(selectedProduct);
    return (
        <>
            <Navbar />
            <div className="fullpage">

                <div className="pro-selected">
                    {mobileData.map((phone) => {
                        return (
                            <>
                                <div className='pro-input'>
                                    <label>
                                        <input type="checkbox" checked={selectedProduct.includes(phone.id)}
                                            onChange={(e) => {
                                                if (!e.target.checked) {
                                                    setSelectedProduct(selectedProduct.filter(id => id !== phone.id));
                                                } else {
                                                    setSelectedProduct([...selectedProduct, phone.id]);
                                                }
                                            }} />{phone.company}
                                    </label>
                                </div>
                            </>
                        )
                    })}


                </div>

                <div className='pageSection'>
                    {
                        filteredProducts.map((item) => (
                            <div>
                                <Link to={`/mobile/${item.id}`} key={item.id}>
                                    <div className='pageImg' key={item.id}>
                                        <img src={item.image} alt={item.model} />
                                    </div>
                                </Link>
                                <div className="proModel">
                                    {item.company} , {item.model}
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default MobilePage
