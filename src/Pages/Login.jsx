import React, { useState } from "react";
import { TbLogin } from "react-icons/tb";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const targetEmail = "atena.taheri91@gmail.com";
    const targetPassword = "123456789";

    if (email === targetEmail && password === targetPassword) {
      window.location.href = "/your-account";
    } else {
      alert("ایمیل یا رمز عبور اشتباه است!");
    }
  };

  return (
    <section className="mt-50">
      <span className="fixed top-25 left-10 border border-[#DF2B2C] bg-[#FFECEC] w-80 h-50">
        <h2 className="text-center mt-5">*مشخصات*</h2>
        <p className="text-center mt-15">ایمیل= atena.taheri91@gmail.com</p>
        <p className="text-center mt-2">رمز عبور= 123456789</p>
      </span>

      <span className="w-full flex flex-col md:flex-row items-center justify-evenly gap-4 px-4">
        <div className=" mt-22 w-full h-100 md:w-1/2 p-6 border border-[#e76061] text-center">
          <h1>*ثبت نام*</h1>
          <input
            className="border w-full h-20 mt-5 rounded-2xl text-center"
            type="text"
            placeholder="لظفا ایمیل خود را وارد کنید....."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="border w-full h-20 mt-5 rounded-2xl text-center"
            type="password"
            placeholder="لظفا رمز عبور خود را وارد کنید....."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="h-12 flex border border-[#DF2B2C] items-center px-4 font-bold rounded bg-[#FFECEC] mt-5 m-auto"
          >
            <TbLogin className="ml-2" /> ثبت نام
          </button>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img className="w-1/2 md:w-full" src="./LOGO.webp" alt="لوگو" />
        </div>
      </span>
    </section>
  );
}

export default Login;
