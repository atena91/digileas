  import { FaClock, FaMapMarkerAlt, FaPhone, FaTelegramPlane } from "react-icons/fa";
  import { IoIosPhonePortrait } from "react-icons/io";
  import { RiInstagramFill } from "react-icons/ri";

  export default function Footer() {
    return (
      
      <footer className=" bg-gray-100 ">
        
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-5 gap-8">

          <div>
            <h3 className="text-lg font-bold mb-3">درباره دیجی‌لیز</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              دیجی‌لیز یک فروشگاه آنلاین تخصصی در حوزه‌ی کالاهای دیجیتال مانند موبایل، لپ‌تاپ، کنسول بازی، گجت و لوازم جانبی است که با تمرکز بر کیفیت بالا، قیمت منصفانه و خدمات مشتری‌محور، تجربه‌ای آسان و هوشمندانه از خرید را برای کاربران فراهم می‌کند. ما معتقدیم محدودیت مالی نباید مانعی برای خرید کالای باکیفیت باشد؛ به همین دلیل با تضمین اصالت کالا، گارانتی معتبر و امکان خرید اقساطی بدون نیاز به ضامن (صرفاً با چک صیادی)، شرایطی منعطف و مطمئن را برای مشتریان فراهم کرده‌ایم. تمامی مراحل خرید به‌صورت آنلاین انجام می‌شود و پس از پرداخت اولین قسط، پشتیبانی تخصصی، راهنما و خدمات ضمانت به مشتری ارائه می‌گردد. دیجی‌لیز با ارائه تخفیف‌های ویژه، ارسال سریع، پشتیبانی 24/7 و طرح‌های متنوع اقساطی، تلاش می‌کند خرید کالاهای دیجیتال را برای همه ممکن، امن و لذت‌بخش سازد.          </p>
        <span className="flex gap-5">
          <FaTelegramPlane className="size-6 text-[#e76061]" />
        <RiInstagramFill className="size-6 text-[#e76061]" />
        </span>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">لینک‌های سریع</h3>
            <ul className="space-y-2">
              {[
                "صفحه اصلی",
                "محصولات",
                "گالری",
                "قوانین و مقررات",
                "راهنمای سفارش",
                "مقالات",
                "درباره ما",
                "تماس با ما",
                "شرایط اقساطی",
              ].map((item) => (
                <li key={item} className="flex justify-between items-center text-sm hover:text-red-600 cursor-pointer">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">محصولات</h3>
            <ul className="space-y-2">
              {[
                "گوشی موبایل",
                "لپ‌تاپ",
                "اکسسوری‌ها",
                "گجت‌های هوشمند",
                "کولر",
                "مشاهده بیشتر +",
              ].map((item) => (
                <li key={item} className="flex justify-between items-center text-sm hover:text-red-600 cursor-pointer">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">تماس با ما</h3>
            <p className="text-sm text-gray-500 leading-relaxed flex items-start">
              <FaMapMarkerAlt className="size-10 text-[#e76061]" />
              تهران - خیابان ولیعصر - روبه روی پارک ملت - نبش کوچه همایون خرم - ساختمان صورتی - پلاک 2665 - واحد 20</p>

            <span className="flex items-center gap-3 mb-8">
              <span>  <p className="flex text-xs mt-2.5 items-center"> <FaPhone className="size-4 text-[#e76061]" />02171057005</p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136580</p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136582  </p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136584</p>    </span>
              <span>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136580</p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136580</p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136580</p>
                <p className="flex text-xs mt-2.5 items-center"> <IoIosPhonePortrait className="size-6 text-[#e76061]" />09103136580</p>

              </span>
            </span>
            <span className=" flex gap-2">
              <FaClock className="size-5 text-[#e76061]" />
              ساعت پاسخگویی
              شنبه تا پنجشنبه 10:00 الی 18:00
            </span>

          </div>

        <div>
    <h3 className="text-lg font-bold mb-3">با اعتماد خرید کنید</h3>

    <span className="flex flex-wrap gap-3 w-48">
      <span className="w-20 border h-fit border-[#e76061] rounded" >
        <img className="w-20" src="./etehad.svg" alt="" />
      </span>

      <span className="w-20 border h-fit border-[#e76061] rounded" >
        <img className="w-20" src="./geir.png" alt="" />
      </span>

      <span className="w-20 border h-fit border-[#e76061] rounded" >
        <img className="w-20" src="./namad.png" alt="" />
      </span>

      <span className="w-20 border h-fit border-[#e76061] rounded"  >
        <img className="w-20 h-20" src="./zarin.webp" alt="" />
      </span>

      <span className="w-full flex justify-center border h-fit border-[#e76061] rounded ">
        <img className="w-20" src="./etemad.png" alt="" />
      </span>
    </span>
  </div>
        </div>
      </footer>
    );
  }
