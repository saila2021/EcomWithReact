import React from 'react'
import { furnitureData } from '../data/furniture'
import Navbar from '../components/Navbar';

const FurniturePage = () => {
    return (
        <>
            <Navbar />
            <div className='pageSection'>
                {
                    furnitureData.map((item) => (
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

export default FurniturePage
