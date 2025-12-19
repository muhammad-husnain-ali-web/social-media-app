'use client'
import { useState, useEffect } from "react";
import Image from "next/image";
import { getComments, likePost } from "@/lib/services";
import { commentPost } from "@/lib/services";
import Link from "next/link";

function formatRelativeTimeOptimized(dateString) {
  const postDate = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - postDate) / 1000);

  if (diffInSeconds < 60) return "just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays <= 6) return `${diffInDays}d ago`;

  return postDate.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

function PostTime({ createdAt }) {
  const [timeText, setTimeText] = useState(formatRelativeTimeOptimized(createdAt));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeText(formatRelativeTimeOptimized(createdAt));
    }, 60000);

    return () => clearInterval(interval);
  }, [createdAt]);

  return <span className="text-gray-500 text-sm">{timeText}</span>;
}

export default function PostList({ posts, onPostCreated }) {

  const [commentText, setCommentText] = useState("");
  const [postId, setPostId] = useState(null)

  const [comments, setComments] = useState({});
  const [showCommentsId, setShowCommentsId] = useState(null);

  const hideComments = async () => {
    setCommentText("");
    setPostId(null)
    setShowCommentsId(false)
  }
  const handleShowComments = async (postId) => {
    if (showCommentsId === postId) {
      setShowCommentsId(null); // hide if already shown
      return;
    }
    const data = await getComments(postId);
    console.log(data)
    setComments(prev => ({ ...prev, [postId]: data }));
    setShowCommentsId(postId);
  };

  const handleLike = async (postId) => {
    const res = await likePost(postId);
    if (res.success) {
      onPostCreated()
    }
  };

  const handleComment = async (postId) => {
    if (!commentText) return;
    const res = await commentPost(postId, commentText);
    if (res.success) {
      setCommentText("");
      setPostId(null)
      setShowCommentsId(false)
      onPostCreated();
    }
  };

  return (
    <div className="w-[95%] lg:container md:px-40 mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className=" bg-white h-[46vh] md:h-[50vh] lg:h-[62vh] shadow-md border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-200 relative"
        >
          {/* User Info */}
          <div className="flex items-center gap-3">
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
                <Link href={`${process.env.NEXT_PUBLIC_HOST}/user/${post.user.id}`} className="hover:text-green-500">

                  <span className="font-semibold text-gray-800 text-sm md:text-base">
                    {post.user.name}
                  </span>
                  <span className="text-gray-400 text-xs">•</span>
                  <PostTime createdAt={post.createdAt} />

                </Link>
              </div>
              <span className="text-gray-500 text-xs">{post.user.username}</span>
            </div>
          </div>

          {/* Post Content */}
          <div className={`mt-3 text-gray-700 text-sm md:text-base leading-relaxed rounded-md p-2 ${!post.imageUrl ? "h-74" : "h-16"} break-words overflow-y-auto`}>
            {post.content}
          </div>

          {/* Optional Post Image */}
          {post.imageUrl && (
            <div className="py-2 my-2 overflow-hidden w-full h-[58%]">
              <img
                src={post.imageUrl}
                alt="Post Image"
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Post Footer (likes, comments later) */}
          <div className="mt-4 flex items-center gap-6 text-gray-500 text-sm absolute bottom-2">
            <button onClick={() => handleLike(post.id)} className="hover:text-green-600 transition-colors">❤️ {post.likes.length} Like</button>

            <button onClick={() => handleShowComments(post.id)} className="hover:text-green-500 transition-colors cursor-pointer">
              💬 {post.comments.length} Comment
            </button>



            {/* {showCommentsId === post.id && comments[post.id] && (

              <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-black/40 rounded-md ">
                    <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">

                  <button className='cursor-pointer absolute top-3 right-3'  onClick={() => { hideComments() }}>
                            <img src="/icons/cross.svg" alt="cross" />
                        </button>

                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    className=" border border-green-500 focus:ring-2 focus:ring-green-300 outline-none rounded px-2 py-1 mt-3 w-full"
                  />
                  <button onClick={() => handleComment(post.id)} className="bg-green-500 w-full my-2 py-2 text-white px-2 rounded-md cursor-pointer">Comment</button>

                {comments[post.id].map(c => (
                  <div key={c.id} className="text-sm text-gray-600">
                    <Link href={`${process.env.NEXT_PUBLIC_HOST}/user/${c.user.id}`}  className="flex items-center gap-3">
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

                          <span className="font-semibold">{c.user.name}</span>
                          <span >{c.user.username}</span>
                      </div>
                    </Link>
                    <div className="text-start m-4">{c.content}</div>
                  </div>
                ))}
              </div>
              </div>
            )} */}


          </div>

          {showCommentsId === post.id && comments[post.id] && (

            <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-10 bg-black/40 rounded-md ">
              <div className="bg-white p-8 rounded-2xl relative shadow-2xl max-h-[70vh] w-[360px]  sm:w-[500px] md:w-[600px] text-center overflow-y-auto">

                <button className='cursor-pointer absolute top-3 right-3' onClick={() => { hideComments() }}>
                  <img src="/icons/cross.svg" alt="cross" />
                </button>

                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className=" border border-green-500 focus:ring-2 focus:ring-green-300 outline-none rounded px-2 py-1 mt-3 w-full"
                />
                <button onClick={() => handleComment(post.id)} className="bg-green-500 w-full my-2 py-2 text-white px-2 rounded-md cursor-pointer">Comment</button>

                {comments[post.id].map(c => (
                  <div key={c.id} className="text-sm text-gray-600">
                    <Link href={`${process.env.NEXT_PUBLIC_HOST}/user/${c.user.id}`} className="flex items-center gap-3">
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

                        <span className="font-semibold">{c.user.name}</span>
                        <span >{c.user.username}</span>
                      </div>
                    </Link>
                    <div className="text-start m-4">{c.content}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ))}

    </div>
  );
}
