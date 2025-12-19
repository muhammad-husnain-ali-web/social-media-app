'use client'
import React from 'react'
import { useState, useEffect } from "react";
import CreatePost from "@/components/CreatePost";
import { getAllPosts, getTimelinePosts } from "@/lib/services";
import PostList from '@/components/Posts';

export default function Home() {
  const [posts, setPosts] = useState(null)
  const [loading, setLoading] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);

  async function loadPosts() {
    setLoading(true)
    const posts1 =  await getTimelinePosts()
    if(posts1.length !== 0)
    {
      setPosts(posts1)
      setLoading(false)
      return
    }
    const posts = await getAllPosts()
    setPosts(posts)
    setLoading(false)
  }

  useEffect(() => { loadPosts() }, [])
  

  if (!isClient) return null;

  return (<>
    <CreatePost onPostCreated={loadPosts}/>
    {posts && <PostList posts={posts} onPostCreated={loadPosts}/>}
  </>
  );
}