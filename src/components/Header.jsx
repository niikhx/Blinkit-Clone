import React from 'react'
import { IoMdArrowDropdown } from "react-icons/io";
import { FiSearch } from "react-icons/fi";
import { BsCart2 } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";


export default function Header() {
  return (
    <header className=' w-full bg-white'>
      {/* header desktop */}
      <div className='hidden md:block border-b border-gray-300'>

        {/* CONTAINER */}
        <div className='max-w-[1280px] mx-auto flex items-center justify-between gap-6 px-4'>

          {/* LEFT SECTION */}
          <div className='flex items-center gap-6'>

            {/* LOGO */}
            <div className='py-4'>
              <h2 className='text-amber-300 text-[40px] font-bold tracking-tight'>
                blink
                <span className='text-green-600'>it</span>
              </h2>
            </div>

            {/* LOCATION */}
            <div className='flex flex-col justify-center border-l border-gray-300 pl-6'>

              <div className='font-bold text-[18px]'>
                Delivery in 9 minutes
              </div>

              <div className='flex items-center text-[12px]'>
                <span className='truncate max-w-[220px]'>
                  Toli Chowki, Hyderabad, Telangana
                </span>

                <IoMdArrowDropdown className='text-2xl ml-1' />
              </div>

            </div>

          </div>

          {/* SEARCH */}
          <div className='flex-1 max-w-[600px]'>

            <div className='flex items-center bg-gray-100 rounded-[8px] px-3 py-3'>

              <FiSearch className='text-2xl text-gray-600 mr-2' />

              <input
                type="text"
                placeholder="Search 'milk'"
                className='bg-transparent outline-none w-full text-sm'
              />

            </div>

          </div>

          {/* RIGHT SECTION */}
          <div className='flex items-center gap-5'>

            <div className='text-[18px] cursor-pointer text-gray-600'>
              Login
            </div>

            <button className='rounded-[8px] flex items-center bg-green-700 px-4 py-3 gap-2 text-white font-semibold'>

              <BsCart2 className='text-2xl' />

              My Cart

            </button>

          </div>

        </div>
      </div>
      {/* header for mobile */}
      <div className='md:hidden'>
        <div className='flex justify-between'>
          <div className='flex flex-col justify-center items-center border-l border-gray-300 '>
            <div className='font-bold text-[18px]'>
              Delivery in 9 minutes
            </div>

            <div className='flex items-center text-[12px]'>
              <span className='pl-5'>Toli Chowki, Hyderabad, Telang...</span>
              <IoMdArrowDropdown className='text-2xl ml-1' />
            </div>
          </div>
          <div>
            <FaRegUserCircle className='text-2xl m-2 ' />
          </div>
        </div>
        <div className=' border border-gray-100 mb-4 mx-auto px-3'>
          <div className='shadow flex items-center mt-4 mb-4 header-mid-sc border border-gray-50 w-full rounded-[8px] py-2 px-2 bg-gray-200'>

            <FiSearch className="text-black text-xl mr-2" />

            <input
              type="text"
              placeholder="Search 'milk..'"
              className="outline-none px-2 text-sm w-full bg-transparent"
            />

          </div>
        </div>
      </div>
    </header>
  )
}
