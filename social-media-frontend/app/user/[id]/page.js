'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getUserProfile, getUserPosts, unfollowUser, followUser, fetchFollowing } from '@/lib/services';
import PostList from '@/components/Posts';
import React from 'react'
import Image from 'next/image';

const Profile = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);

    async function loadPost() {
        const userPosts = await getUserPosts(id);
        setPosts(userPosts);
    }
    async function loadData() {
        setLoading(true);
        const userData = await getUserProfile(id);
        const userPosts = await getUserPosts(id);
        setUser(userData.user);
        setPosts(userPosts);
        setLoading(false);
    }

    async function isFollowingUser() {
        const data = await fetchFollowing(id)
        setIsFollowing(data)
    }

    useEffect(() => {
        loadData();
        isFollowingUser()
    }, [id]);

    if (loading) return
    (<>
        <p className="text-center py-10 text-gray-500">Loading profile...</p>
    </>)
    if (!user)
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
                            {user.name}
                        </span>
                        <span className="text-gray-500 text-xs">{user.username}</span>
                    </div>
                </div>


            </div>
            <p className="text-sm text-center text-gray-500">{user.totalPosts} posts</p>

            <div className="w-[95%] lg:container flex justify-center items-center mx-auto py-2">
                <button
                    onClick={async () => {
                        if (isFollowing) {
                            await unfollowUser(user.id);
                            setIsFollowing(false);
                        } else {
                            await followUser(user.id);
                            setIsFollowing(true);
                        }
                    }}
                    className={`px-4 py-1 rounded-full text-white cursor-pointer ${isFollowing ? "bg-gray-500" : "bg-green-600"}`}
                >
                    {isFollowing ? "Following" : "Follow"}
                </button>
            </div>

            {posts && <PostList posts={posts} onPostCreated={loadPost} />}

        </>
    )
}

export default Profile
