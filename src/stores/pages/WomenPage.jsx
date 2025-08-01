import React from 'react'
import Navbar from '../components/Navbar';
import { womanData } from '../data/woman';

const WomenPage = () => {
    return (
        <>
            <Navbar />
            <div className='pageSection'>
                {
                    womanData.map((item) => (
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

export default WomenPage
