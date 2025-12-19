'use client'
import { useState, useContext } from 'react'
import AuthContext from "@/app/context/useContext";
import { createPost } from '@/lib/services'
import { UploadImage } from '@/lib/services'
import toast from 'react-hot-toast';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useContext(AuthContext)
  const [image, setImage] = useState(null)
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!user?.auth) return toast.error("Login first!");
    if (content.length < 9) {
      toast.error("minimum 10 character post");
      setIsSubmitting(false)
      return
    }

    const file = image
    if (!file) {
      const res2 = await createPost({ content })
      if (res2) {
        setContent('')
        toast.success("Post p created successfully!");
        onPostCreated()
      } else {
        toast.error("Something went wrong!");
      }

      setIsSubmitting(false)
      return
    };

    const formData = new FormData();
    formData.append("file", file);
    const res = await UploadImage(formData)

    const post = {
      content: content,
      imageUrl: res.url
    }
    const res2 = await createPost(post)
    if (res2) {
      setContent('')
      toast.success("Post created successfully!");
      onPostCreated()
    } else {
      toast.error("Something went wrong!");
    }
    setIsSubmitting(false)
  }

  return (
    <div className="p-3 w-[95%] lg:container md:px-40 py-5 md:py-16 mx-auto">
      <h1 className="text-4xl text font-bold text-center">
        <span className="text-green-500">&lt;</span>
        <span>Social</span>
        <span className="text-green-500">Media/&gt;</span>
      </h1>

      <p className="text-green-900 text-lg text-center">
        Your own social Media
      </p>

      <form onSubmit={handleSubmit} className="w-full flex flex-col p-4 text-black gap-4 items-center">
        <textarea
          className="rounded border border-green-500 focus:ring-2 focus:ring-green-300 outline-none w-full p-4 py-1 bg-white"
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <label
          htmlFor="file"
          className="mt-3 px-4 py-2 rounded-lg "
        >
          <img
            src={"/icons/camera.svg"}
            className="w-12 h-12 mx-auto rounded-full object-cover cursor-pointer"
            alt="camera"
          />
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => { setImage(e.target.files[0]) }}
          className="hidden"
          id="file"
        />
        {/* <button
          type="submit"
          className="flex justify-center items-center gap-2 text-white bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit
            border border-green-900 cursor-pointer"
        >Post</button> */}
        <button
          type="submit"
          className="flex justify-center items-center gap-2 text-white bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit
            border border-green-900 cursor-pointer"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"></path>
              </svg>
            </div>
          ) : (
            "Post"
          )}
        </button>
      </form>
    </div>
  )
}

export default CreatePost
