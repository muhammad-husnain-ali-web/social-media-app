'use client'
import React from "react";
import { useState } from "react";
import Link from "next/link";
import Button from "@/components/Button";
import { login } from "@/lib/services";
import { useRouter } from 'next/navigation'
import { ToastContainer, toast } from "react-toastify";
import { useContext } from 'react'
import AuthContext from "@/app/context/useContext";

const Login = () => {
  const router = useRouter()

  const [form, setForm] = useState({
    emailOrUsername: "",
    password: "",
  });
  const { setUser } = useContext(AuthContext)
  const [showPwd, setShowPwd] = useState(false);
  const [isloading, setIsloading] = useState(false);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsloading(true);
    const res = await login(form);
    setIsloading(false);
    if (res.statusCode === 400) {
      toast(res.message[0])
    }
    if (!res.success) {
      toast(res.message);
    }

    if (res.success) {
      setUser({ auth: true, user: res.user })
      router.push(`${process.env.NEXT_PUBLIC_HOST}`)
    }
  };

  return (
    <div className="flex justify-center">
      <ToastContainer />
      <form
        className="w-[90%] md:w-[70%] lg:w-[50%] my-14 p-4 border border-green-800 rounded-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-green-500 text-xl p-4">Login your account</h2>
        <div className="bg-green-800 h-px"></div>


        <label
          htmlFor="emailOrUsername"
          className="text-green-300 text-lg px-4 py-2 block"
        >
          Enter your email or username:
        </label>
        <input
          value={form.emailOrUsername}
          onChange={handleChange}
          placeholder="Enter your email or username"
          className="rounded-full border border-green-500 focus:ring-2 focus:ring-green-300 outline-none w-full p-4 py-1 bg-white"
          type="text"
          name="emailOrUsername"
          id="emailOrUsername"
        />

        <label
          htmlFor="password"
          className="text-green-300 text-lg px-4 py-2 block"
        >
          Enter your password:
        </label>

        <div className="relative">
          <input
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your name"
            className="rounded-full border border-green-500 focus:ring-2 focus:ring-green-300 outline-none w-full p-4 py-1 bg-white"
            type={showPwd ? "text" : "password"}
            name="password"
            id="password"
          />
          <img
            onClick={() => setShowPwd(!showPwd)}
            src={showPwd ? "/icons/eye-off.svg" : "/icons/eye.svg"}
            className="absolute right-2 top-1 cursor-pointer"
            alt="toggle"
          />
        </div>

        <div className="flex sm:flex-row flex-col items-center justify-between w-full">
          <div className="my-2">
            Dont have an account?{" "}
            <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/register`} className="text-green-600 underline">
              register
            </Link>
          </div>
        </div>

        <Button isSubmitting={isloading} title={"Login"} />
      </form>
    </div>
  );
};

export default Login;
