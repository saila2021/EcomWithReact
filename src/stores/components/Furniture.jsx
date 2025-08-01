import React from 'react'
import { furnitureData } from '../data/furniture' // Assuming you have a furnitureData array

const Furniture = () => {
    // Assuming you have a furnitureData array similar to mobilesData and menData
    const firstFiveImages = furnitureData.slice(0, 5);
    return (
        <>
            <div className='proTitle'>
                <h2>Furniture</h2>
            </div>
            <div className='proSection'>
                {
                    firstFiveImages.map((item) => (
                        <div className='imgBox' key={item.id}>
                            <img className='proImage' src={item.image} alt={item.model} />
                        </div>
                    ))
                }
            </div>
        </>
    )

}

export default Furniture
