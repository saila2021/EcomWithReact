import React from 'react'
import { menData } from '../data/men'
import Navbar from '../components/Navbar';

const MenPage = () => {
  return (
     <>
            <Navbar/>
     <div className='pageSection'>
                   {
                       menData.map((item) => (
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

export default MenPage
