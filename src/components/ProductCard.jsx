import React from 'react'

export default function ProductCard({ img, name, price, quantity }) {
  return (
    <div className='rounded-lg bd shadow-sm cursor-pointer flex flex-col justify-between m-4 p-3 text-sm
     bg-white h-[270px]'>

      <div className='flex flex-col gap-1'>
        <img className='w-24 mx-auto' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/62f53af6-6b73-4c65-9df1-40021dc711a4.png" alt="" />
        <span className='w-[50px] text-center rounded-[5px] bg-gray-200 font-semibold text-[12px]'>8 mins</span>
        <div className='font-semibold line-clamp-2'>Heritage Daily Health Toned Milk</div>
        <span className='text-gray-500'>500 ml</span>
      </div>
      <div className='flex justify-between items-center'>
        <span className='font-semibold'>₹ 54</span>
        <button className='bg-green-100 px-6 font-semibold text-[rgb(49,134,22)] py-1.5 rounded-lg border border-[rgb(49,134,22)]'>
          Add
        </button>
      </div>

    </div>
  )
}