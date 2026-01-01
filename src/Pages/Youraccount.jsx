import React from 'react'
import Header from '../components/Header2'

function Youraccount() {
  return (
    <div>
      <Header />

      <h1 className='text-center my-auto' style={{fontSize:'50px', marginTop:'100px'}}>
        شما ادمین این سایت هستید
      </h1>
      <p className='text-center' style={{fontSize:'30px'}}>
        برای وارد شدن به ادمین پنل به لینک زیر کلیک کنید.
      </p>
      <span className='flex justify-center items-center'>
        <a className='text-center' href="https://atena91.github.io/Admin-panel/">admin-panel</a>
      </span>
    </div>
  )
}

export default Youraccount
