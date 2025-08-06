import React from 'react'
import { fetchData } from '../../hooks/usefetchData'
import Card from '../Card'

const CardsSide = () => {

    const {data, loading, error} = fetchData("https://api.escuelajs.co/api/v1/products")
    if(loading){
        return <p>Loading</p>
    }
    if(error){
        return <p>{error}</p>
    }
  return (
    <div className=' w-[80%]'>
        <div className='flex justify-between items-center'>
            <div>
            <p className='font-bold text-[32px] leading-[100%] tracking-[0%] align-middle'>Casual</p>
        </div>
        <div className='flex gap-3'>
             <p className='font-normal text-base leading-[100%] tracking-[0%] text-[#666666]'>Showing 1-10 of 100 Products</p>
            <p className='font-normal text-base leading-[100%] tracking-[0%]'>Sort by: Most Popular</p>
        </div>
        </div>
        <div className='grid grid-cols-3 gap-10 mt-4'>
            {Array.isArray(data) && data.map(item => (
                <Card data={item}/>
            ))}
        </div>
    </div>
  )
}

export default CardsSide;