'use client'
import React from 'react'
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext } from 'react'
import AuthContext from "@/app/context/useContext";
import { getMyPost, getMyProfile, logout } from '@/lib/services'
import { useState, useEffect } from 'react';
import PostList from '@/components/Posts';

const Profile = () => {
    const router = useRouter()
    const [user1, setUser1] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, setUser } = useContext(AuthContext)

    async function loadPost() {
        const userPosts = await getUserPosts(id);
        setPosts(userPosts);
    }

    async function loadData() {
        setLoading(true);
        const userData = await getMyProfile();
        const userPosts = await getMyPost();
        setUser1(userData.user);
        setPosts(userPosts);
        setLoading(false);
    }

    useEffect(() => {
        loadData();
    }, []);

    const handleLogout = async () => {
        await logout()
        setUser({ auth: false, user: null })
        router.push(`${process.env.NEXT_PUBLIC_HOST}/auth/login`);
    };

    if (loading) return
    (<>
        <p className="text-center py-10 text-gray-500">Loading profile...</p>
    </>)
    if (!user1)
        return (<>
            <p className="text-center py-10 text-gray-500">User not found</p>
        </>)

    return (
        <>
            <div className="p-3 w-[95%] lg:container md:px-40 py-5 md:py-16 mx-auto">
                <h1 className="text-4xl text font-bold text-center">
                    <span className="text-green-500">&lt;</span>
                    <span>Social</span>
                    <span className="text-green-500">Media/&gt;</span>
                </h1>

                <p className="text-green-900 text-lg text-center">
                    Your own social Media
                </p>
            </div>

            <div className="w-[95%] lg:container mx-auto py-2">
                <div className=" w-full flex justify-center items-center gap-1">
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
                        <span className="font-semibold text-gray-800 text-sm md:text-base">
                            {user1.name}
                        </span>
                        <span className="text-gray-500 text-xs">{user1.username}</span>
                    </div>
                </div>

            </div>

            <p className="text-sm text-center text-gray-500">{user1.totalPosts} posts</p>

            <div className="w-[95%] lg:container flex justify-center items-center mx-auto py-2">
                <div className="logout flex items-center gap-1">
                    <Image
                        src="/icons/logout.svg"
                        width={30}
                        height={30}
                        alt="logo"
                    />
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 rounded-md text-red-600 hover:bg-red-50 cursor-pointer">Logout</button>
                </div>
            </div>


            {posts && <PostList posts={posts} onPostCreated={loadPost} />}

        </>
    )
}

export default Profile
