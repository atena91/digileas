import { BsCart } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import { IoIosMenu } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { TbLogin } from "react-icons/tb";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-white shadow">
      <div className="flex items-center justify-between p-4 md:px-8">

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          <IoMdMenu size={28} />
        </button>

        <Link to="/" className="mx-auto md:mx-0">
          <img className="w-36 md:w-48" src="./LOGO.webp" alt="لوگو" />
        </Link>

        <button className="md:hidden">
          <CiSearch size={24} />
        </button>

        <div className="hidden md:flex items-center gap-8">
          <div className="relative w-64">
            <input
              type="text"
              placeholder="جستجو..."
              className="w-full h-12 bg-gray-100 rounded pr-10 pl-3 focus:outline-none"
            />
            <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>

          <ul className="flex items-center gap-4">
            <li className="flex items-center p-2 text-sm text-[#DF2B2C] bg-[#FFECEC] rounded">
              <IoIosMenu className="ml-1" /> محصولات
            </li>
            <li className="p-2 text-sm border border-[#DF2B2C] rounded text-[#DF2B2C]">
              صفحه اصلی
            </li>
            <li className="p-2 text-sm text-gray-500">راهنمای سفارش</li>
            <li className="p-2 text-sm text-gray-500">درباره ما</li>
            <li className="p-2 text-sm text-gray-500">تماس با ما</li>
          </ul>
        </div>

        <div className="hidden md:flex gap-4">
          <Link to="/cart">
            <button className="h-12 flex items-center px-4 font-bold rounded bg-[#FFECEC]">
              سبد خرید <BsCart className="text-[#DF2B2C] size-5" />
            </button>
          </Link>
          <Link to="/Login">
            <button className="h-12 flex items-center px-4 font-bold rounded bg-[#FFECEC]">
              ثبت نام | ورود <TbLogin className="size-6 text-[#DF2B2C]" />
            </button>
          </Link>
        </div>
      </div>

      {open && (
        <ul className="md:hidden flex flex-col gap-2 p-4 border-t bg-white">
          <li className="p-2 text-sm text-[#DF2B2C] bg-[#FFECEC] rounded">
            محصولات
          </li>
          <li className="p-2 text-sm border border-[#DF2B2C] rounded text-[#DF2B2C]">
            صفحه اصلی
          </li>
          <li className="p-2 text-sm text-gray-500">راهنمای سفارش</li>
          <li className="p-2 text-sm text-gray-500">درباره ما</li>
          <li className="p-2 text-sm text-gray-500">تماس با ما</li>
          <Link to="/cart">
            <button className="h-12 flex items-center px-4 font-bold rounded bg-[#FFECEC]">
              سبد خرید <BsCart className="text-[#DF2B2C] size-5" />
            </button>
          </Link>
          <Link to="/Login">
            <button className="h-12 flex items-center px-4 font-bold rounded bg-[#FFECEC]">
              ثبت نام | ورود <TbLogin className="size-6 text-[#DF2B2C]" />
            </button>
          </Link>

        </ul>

      )}
    </header>
  );
}
