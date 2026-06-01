import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className='w-full py-8 border-t border-gray-200 bg-white'>

      {/* MAIN CONTAINER */}
      <div className='max-w-[1280px] mx-auto px-4'>

        {/* TOP FOOTER */}
        <div className='flex flex-col md:flex-row gap-10'>

          {/* LEFT SECTION */}
          <div className='w-full md:w-[30%]'>

            <div className='mb-4'>
              <h2 className='text-xl font-semibold'>
                Useful Links
              </h2>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 text-gray-600 text-sm'>

              <div>
                <ul>
                  <li className='mb-2 cursor-pointer hover:text-black'>Blog</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Privacy</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Terms</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>FAQs</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Security</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2 cursor-pointer hover:text-black'>About</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Careers</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Partner</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Support</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2 cursor-pointer hover:text-black'>Contact</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Delivery</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Help</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Security</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2 cursor-pointer hover:text-black'>About</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Careers</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Partner</li>
                  <li className='mb-2 cursor-pointer hover:text-black'>Support</li>
                </ul>
              </div>

            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className='w-full md:w-[70%]'>

            <div className='mb-4'>
              <span className='text-xl font-semibold'>
                Categories
              </span>

              <span className='text-green-700 pl-2 cursor-pointer'>
                See All
              </span>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-gray-600 text-sm'>

              <div>
                <ul>
                  <li className='mb-2'>Vegetables & Fruits</li>
                  <li className='mb-2'>Cold Drinks & Juices</li>
                  <li className='mb-2'>Bakery & Biscuits</li>
                  <li className='mb-2'>Dry Fruits & Masala</li>
                  <li className='mb-2'>Paan Corner</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2'>Pharma & Wellness</li>
                  <li className='mb-2'>Personal Care</li>
                  <li className='mb-2'>Magazines</li>
                  <li className='mb-2'>Electronics</li>
                  <li className='mb-2'>Toys & Games</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2'>Beauty Products</li>
                  <li className='mb-2'>Home Essentials</li>
                  <li className='mb-2'>Kitchen Items</li>
                  <li className='mb-2'>Stationery</li>
                  <li className='mb-2'>Baby Care</li>
                </ul>
              </div>

              <div>
                <ul>
                  <li className='mb-2'>Pet Care</li>
                  <li className='mb-2'>Dairy Products</li>
                  <li className='mb-2'>Snacks</li>
                  <li className='mb-2'>Frozen Food</li>
                  <li className='mb-2'>Ice Creams</li>
                </ul>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className='border-t border-gray-200 mt-8 pt-6'>

          <div className='flex flex-col lg:flex-row justify-between items-center gap-6'>

            {/* COPYRIGHT */}
            <div className='text-center lg:text-left'>
              <p className='text-gray-500 text-sm'>
                © Blink Commerce Private Limited, 2016-2026
              </p>
            </div>

            {/* DOWNLOAD APP */}
            <div className='flex flex-col sm:flex-row items-center gap-4'>

              <p className='font-semibold text-gray-600'>
                Download App
              </p>

              <div className='flex gap-3'>

                <img
                  className='w-[120px] h-[38px] object-contain cursor-pointer'
                  src="https://blinkit.com/d61019073b700ca49d22.png"
                  alt="Google Play"
                />

                <img
                  className='w-[120px] h-[38px] object-contain cursor-pointer'
                  src="https://blinkit.com/8ed033800ea38f24c4f0.png"
                  alt="App Store"
                />

              </div>
            </div>

            {/* SOCIAL ICONS */}
            <div className='flex items-center gap-4'>

              <div className='bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition'>
                <FaFacebook className='text-2xl' />
              </div>

              <div className='bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition'>
                <FaSquareXTwitter className='text-2xl' />
              </div>

              <div className='bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition'>
                <FaInstagram className='text-2xl' />
              </div>

              <div className='bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition'>
                <FaLinkedin className='text-2xl' />
              </div>

            </div>

          </div>

        </div>

      </div>
    </footer>
  )
}