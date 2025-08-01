import React from 'react'
import { watchData } from '../data/watch'
import Navbar from '../components/Navbar';

const Watchpage = () => {

    return (
        <>
            <Navbar />
            <div className='pageSection'>
                {
                    watchData.map((item) => (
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

export default Watchpage
