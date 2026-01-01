import React from 'react'

function Navar() {
    return (
        <div className=' mb-0 mt-20 flex flex-wrap justify-center md:justify-between w-full bg-[#FFECEC] py-6 gap-4 px-4'>
            <div className="flex w-1/2 md:w-auto justify-center md:justify-start gap-4 items-center">
                <img className='w-15' src="./51.webp" alt="" />
                <div>
                    <h2 className='text-lg'>24 ساعت شبانه روز</h2>
                    <p className="text-[#DF2B2C]">7 روز هفته</p>
                </div>
            </div>

            <div className="flex w-1/2 md:w-auto justify-center md:justify-start gap-4 items-center">
                <img className='w-15' src="./50.webp" alt="" />
                <div>
                    <h2 className='text-lg'>پرداخت در محل</h2>
                    <p className="text-[#DF2B2C]">امکان پرداخت در محل</p>
                </div>
            </div>

            <div className="flex w-1/2 md:w-auto justify-center md:justify-start gap-4 items-center">
                <img className='w-15' src="./52.webp" alt="" />
                <div>
                    <h2 className='text-lg'>قیمت شگفت انگیز</h2>
                    <p className="text-[#DF2B2C]">همراه با تخفیفات ویژه</p>
                </div>
            </div>

            <div className="flex w-1/2 md:w-auto justify-center md:justify-start gap-4 items-center">
                <img className='w-15' src="./51.webp" alt="" />
                <div>
                    <h2 className='text-lg'>تضمین اصالت کالا</h2>
                    <p className="text-[#DF2B2C]">1 سال گارانتی معتبر</p>
                </div>
            </div>
        </div>
    )
}

export default Navar
