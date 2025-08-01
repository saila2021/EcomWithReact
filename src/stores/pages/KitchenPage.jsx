import React from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar';

const KitchenPage = () => {
    return (
        <>
            <Navbar />
            <div className='pageSection'>
                {
                    kitchenData.map((item) => (
                        <div>
                            <div className='pageImg' key={item.id}>
                                <img src={item.image} alt={item.model} />
                            </div>
                            <div className="proModel">
                                {item.company} , {item.model}
                            </div>
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default KitchenPage
