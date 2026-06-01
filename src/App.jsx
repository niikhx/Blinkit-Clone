import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import CategoryGrid from './components/CategoryGrid'
import ProductSlider from './ProductSlider'

export default function App() {
  return (
    <>
      <Header />
      <div className='max-w-7xl mx-auto'>
        <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg" alt="" className='w-full h-full' />
      </div>
      <div className='max-w-7xl  grid grid-cols-4 gap-x-4 ml-2.5'>
        <img className=' cursor-pointer ml-10' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" />
        <img className=' cursor-pointer ml-12' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/pet_crystal_WEB-1.png" alt="" />
        <img className=' cursor-pointer ml-14' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/baby_crystal_WEB-1.png" alt="" />
      </div>
      <CategoryGrid />
      <ProductSlider title="Chocolates"  />
      <ProductSlider title="Milk" />
      <ProductSlider title="Cold Drinks & Juices" />
      <ProductSlider title="Hookah" />
      <ProductSlider title="Rice" />
      <ProductSlider title="Masala & Spices" />
      <Footer />
    </>
  )
}
