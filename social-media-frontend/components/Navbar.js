
'use client'
import { useState } from "react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext } from 'react'
import AuthContext from "@/app/context/useContext";
// import { logout } from "@/lib/services";

const Navbar = () => {

    const router = useRouter()
    // const [dropDown, setDropDown] = useState(false)
    const { user, setUser } = useContext(AuthContext)

    const [showsearchBar, setshowsearchBar] = useState(false)
    const [searchvalue, setsearchvalue] = useState("")

    const searchUser = () => {
        router.push(`/search?q=${searchvalue}`)
    }

    // const handleLogout = async () => {
    //     setDropDown(false)
    //     await logout()
    //     setUser({ auth: false, user: null })
    //     router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/login`);
    // };

    return (
        <div>

            <nav className="bg-slate-800 text-white">
                <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
                    <div className="logo font-bold text-white text-2xl">
                        <span className="text-green-500">&lt;</span>
                        <span>Social </span>
                        <span className="text-green-500">Media Lite/&gt;</span>
                    </div>

                    <div className="flex justify-center items-center gap-2">
                        {user && user.auth ? (
                            <>
                                <button className='cursor-pointer' onClick={() => { setshowsearchBar(!showsearchBar) }}>
                                    <svg viewBox="0 0 24 24" fill="white" width="18px" height="18px" aria-hidden="true" focusable="false">
                                        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                                        <path d="M0 0h24v24H0z" fill="none"></path>
                                    </svg>
                                </button>
                                <Link href="/">Home</Link>
                                {/* <button className='bg-blue-600 cursor-pointer px-3 py-1 rounded' onClick={() => { setDropDown(!dropDown) }} onMouseOver={() => { setDropDown(true) }} onMouseLeave={() => { setDropDown(false) }} >
                                    <Image
                                        src="icons/user.svg"
                                        width={30}
                                        height={30}
                                        alt="logo"
                                    />
                                </button> */}
                                <Link href={`${process.env.NEXT_PUBLIC_HOST}/profile`} className='bg-green-600 cursor-pointer px-3 py-1 rounded' >
                                    <Image
                                        src="icons/user.svg"
                                        width={30}
                                        height={30}
                                        alt="logo"
                                    />
                                </Link>
                            </>
                        ) : (
                            <Link href={`${process.env.NEXT_PUBLIC_HOST}/auth/login`} className='bg-green-600 cursor-pointer px-3 py-1 rounded' >Login</Link>
                        )}

                        {/* {dropDown && (
                            <div className='absolute z-30 top-10 right-3' onMouseOver={() => { setDropDown(true) }} onMouseLeave={() => { setDropDown(false) }}>

                                <div className=" mt-2 px-4 py-2 w-48 bg-white text-black rounded-lg shadow-lg">
                                    <div className="px-4 py-2 border-b">
                                        <div className="logout flex items-center gap-1">
                                            <Image
                                                src="/user1.svg"
                                                width={30}
                                                height={30}
                                                alt="myorders"
                                            />
                                            <p className="font-medium">Hello, {user.user.name}</p>
                                        </div>
                                    </div>
                                    <div className="logout flex items-center gap-1">
                                        <Image
                                            src="/logout.svg"
                                            width={30}
                                            height={30}
                                            alt="logo"
                                        />
                                        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">Logout</button>
                                    </div>
                                </div>
                            </div>
                        )} */}
                    </div>

                </div>
            </nav>

            {showsearchBar && (<div className='className=" flex justify-center items-center text-white '>
                <div className="search lg:w-1/2 w-10/12 mx-auto bg-[#1d1d1d] fixed top-16 z-10 flex items-center justify-between gap-2 border border-[#2f2f2e] rounded-lg py-1 px-4 ">
                    <input value={searchvalue} onChange={(e) => { setsearchvalue(e.target.value) }} className='text-[#b0b0b0] w-full py-2 px-2 rounded-sm focus:outline focus:outline-gray-900' type="text" placeholder='Search for movies' />
                    <button className='cursor-pointer' onClick={searchUser}>
                        <svg viewBox="0 0 24 24" fill="white" width="18px" height="18px" aria-hidden="true" focusable="false">
                            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                            <path d="M0 0h24v24H0z" fill="none"></path>
                        </svg>
                    </button>
                </div>
            </div>)}

        </div>
    );
};

export default Navbar;
