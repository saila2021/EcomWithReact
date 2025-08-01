import React from 'react'
import { acData } from '../data/ac'
import Navbar from '../components/Navbar';

const AcPage = () => {
  return (
    <>
            <Navbar />
            <div className='pageSection'>
                {
                    acData.map((item) => (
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

export default AcPage
