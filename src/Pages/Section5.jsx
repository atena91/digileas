import React from 'react'
  import { TbLogin } from "react-icons/tb";


function Section5() {
    return (
        <section className='mt-10 hidden sm:block'>
            <h1 className="font-bold border-b-2 border-b-[#DF2B2C] w-fit text-lg " style={{ fontSize: '30px', }}>خواندنی</h1>
            <div className='flex justify-evenly mt-4'>


                <div className=' p-2 w-60 h-90 border border-gray-400 hover:border-[#E00B0B] trans rounded-2xl'>
                    <img className='rounded-t-2xl' src="./15.webp" alt="" />
                    <h1 style={{ fontSize: '20px' }}>نحوه خرید اقساطی از دیج..</h1>
                    <p className='mt-2 text-gray-500'>یکی از دغدغه‌های کاربران هنگام خرید اقساطی، آگاهی نداشتن از مراحل و رون...</p>
                    <span className="text-[#DF2B2C] flex "> <TbLogin className="size-7 text-[#DF2B2C]" />مشاهده بیشتر</span>
                </div>




                <div className=' p-2 w-60 h-90 border border-gray-400 hover:border-[#E00B0B] trans rounded-2xl'>
                    <img className='rounded-t-2xl' src="./16.webp" alt="" />
                    <h1 style={{ fontSize: '20px' }}>چرا خرید از دیجی لیز ...</h1>
                    <p className='mt-2 text-gray-500'>در میان صدها فروشگاه دیجیتال آنلاین، پیدا کردن فروشگاهی که هم قابل اعتم...</p>
                    <span className="text-[#DF2B2C] flex"> <TbLogin className="size-7 text-[#DF2B2C]" />مشاهده بیشتر</span>
                </div>





                <div className=' p-2 w-60 h-90 border border-gray-400 hover:border-[#E00B0B] trans rounded-2xl'>
                    <img className='rounded-t-2xl' src="./17.webp" alt="" />
                    <h1 style={{ fontSize: '20px' }}>فروش  لوازم جانب...</h1>
                    <p className='mt-2 text-gray-500'>شاید گوشی یا لپ‌تاپ داشته باشید، اما بدون لوازم جانبی دیجیت...</p>
                    <span className=" flex text-[#DF2B2C]"> <TbLogin className="size-7 text-[#DF2B2C]" />مشاهده بیشتر</span>
                </div>




                <div className=' p-2 w-60 h-90 border border-gray-400 hover:border-[#E00B0B] trans rounded-2xl'>
                    <img className='rounded-t-2xl' src="./18.webp" alt="" />
                    <h1 style={{ fontSize: '20px' }}>راهنمای خرید اقساطی....</h1>
                    <p className='mt-2 text-gray-500'>در دنیای امروز، داشتن لپ‌تاپ برای کار، تحصیل یا سرگرمی به یک ضرور...</p>
                    <span className="text-[#DF2B2C] flex"> <TbLogin className="size-7 text-[#DF2B2C]" />مشاهده بیشتر</span>
                </div>





                <div className=' p-2 w-60 h-90 border border-gray-400 hover:border-[#E00B0B] trans rounded-2xl'>
                    <img className='rounded-t-2xl' src="./19.webp" alt="" />
                    <h1 style={{ fontSize: '20px' }}>خرید اقساطی گوشی...</h1>
                    <p className='mt-2 text-gray-500'>با افزایش قیمت گوشی‌های هوشمند در بازار ایران، بسیاری از افراد برای تعوی...</p>
                    <span className="text-[#DF2B2C] flex"> <TbLogin className="size-7 text-[#DF2B2C]" />مشاهده بیشتر</span>
                </div>
            </div>
        </section>
    )
}

export default Section5