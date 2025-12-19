'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { searchUsers } from '@/lib/services'

const search = () => {

    const searchParam = useSearchParams()
    const [search, setsearch] = useState(searchParam.get("q"))
    const [users, setUsers] = useState([])

    const searchUser = async () => {
        const res = await searchUsers(search)
        setUsers(res)
    }

    useEffect(() => {
        setsearch(searchParam.get("q"))
    }, [searchParam])

    useEffect(() => {
        searchUser();
    }, [search])

    return (
        <>
            <div className='p-3 w-[95%] lg:container md:px-40 py-5 md:py-16 mx-auto'>
                <div className="flex flex-col justify-center ">
                    <h1 className="font-bold text-3xl text-center lg:my-16 my-3 mx-2">Search Results for: <span className='text-blue-400'>{search}</span></h1>

                    <div className="h-px bg-[#b0b0b0] w-full opacity-25"></div>

                    {users.length === 0 ? (
                        <div className=' flex flex-col'>
                            <h1 className="font-bold text-3xl text-center lg:my-16 my-3 mx-2">Nothing Found</h1>
                            <div className="h-px bg-[#b0b0b0] w-full mb-6 opacity-25"></div>
                            <p className='text-2xl '>Sorry, but nothing matched your search terms. Please try again with some different keywords.</p>
                        </div>
                    ) : (

                        users.map((user) => (
                            <div
                                key={user.id}
                                className="bg-white shadow-md border my-2 border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-200"
                            >

                                <div className="flex items-center ">
                                    <div className="bg-gray-200 p-1 rounded-full w-fit">
                                        <Image
                                            src="/icons/user.svg"
                                            width={40}
                                            height={40}
                                            alt="User Icon"
                                            className="invert"
                                        />
                                    </div>

                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <Link href={`${process.env.NEXT_PUBLIC_HOST}/user/${user.id}`} className="hover:text-green-500">

                                                <span className="font-semibold text-gray-800 text-sm md:text-base">
                                                    {user.name}
                                                </span>

                                            </Link>
                                        </div>
                                        <span className="text-gray-500 text-xs">{user.username}</span>
                                    </div>
                                </div>

                            </div>
                        ))
                    )
                    }

                </div>
            </div>
        </>
    )
}

export default search
