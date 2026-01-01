import React from 'react'

function Section2() {
  return (
    <section className='mt-10'>
      <h1 className='font-bold text-center'>دسته بندی محصولات</h1>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 justify-items-center">
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./mobile.webp" alt="" />
        </div>
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./top.webp" alt="" />
        </div>
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./clock.webp" alt="" />
        </div>
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./brash.webp" alt="" />
        </div>
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./air.webp" alt="" />
        </div>
        <div>
          <img className='w-48 transition-transform duration-300 ease-in-out hover:-translate-y-2' src="./glass.webp" alt="" />
        </div>
      </div>

      <hr className='text-gray-300 mt-5' />
    </section>
  )
}

export default Section2
