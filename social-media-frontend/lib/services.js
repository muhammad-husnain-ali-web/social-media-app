const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function register(form) {
    let r = await fetch(`${API_URL}/auth/register`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
    })
    let res = await r.json();
    return res
}

export async function login(form) {
    let r = await fetch(`${API_URL}/auth/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include"
    })
    let res = await r.json();
    return res
}

export async function logout() {
    let r = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });
    let res = await r.json();
    return res
}


export async function userFound() {
    let r = await fetch(`${API_URL}/auth/me`, {
        credentials: "include"
    })
    let res = await r.json();
    return res
}

export async function UploadImage(formData) {
    let r = await fetch(`${API_URL}/posts/imageUpload`, {
       method: "POST",
       body: formData,
        credentials: "include"
    });
    let res = await r.json();
    return res
}


export async function createPost(data) {
    let r = await fetch(`${API_URL}/posts`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
    })
    let res = await r.json();
    return res
}


export async function getAllPosts() {
    const r = await fetch(`${API_URL}/posts`, { credentials: "include" });
    return await r.json();
}

export async function getTimelinePosts() {
  const r = await fetch(`${API_URL}/posts/timeline`, { credentials: "include" });
  return r.json();
}


export async function likePost(postId) {
    const r = await fetch(`${API_URL}/posts/${postId}/like`, {
        method: "POST",
        credentials: "include",
    });
    return await r.json();
}

export async function commentPost(postId, text) {
    const r = await fetch(`${API_URL}/posts/${postId}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        credentials: "include",
    });

    const res = await r.json();
    return res
}

export async function getComments(postId) {
  const r = await fetch(`${API_URL}/posts/${postId}/comments`, { credentials: "include" });
  return r.json();
}


export async function getMyProfile() {
    const r = await fetch(`${API_URL}/auth`, { credentials: "include" });
    return await r.json();
}

export async function getMyPost() {
    const r = await fetch(`${API_URL}/posts/userPost`, { credentials: "include" });
    return await r.json();
}

export async function getUserProfile(userId) {
    const r = await fetch(`${API_URL}/auth/${userId}`, { credentials: "include" });
    return await r.json();
}

export async function getUserPosts(userId) {
    const r = await fetch(`${API_URL}/posts/user/${userId}`, { credentials: "include" });
    return await r.json();
}


export async function followUser(id) {
    const r = await fetch(`${API_URL}/auth/follow/${id}`, { method: "POST", credentials: "include" });
    return r.json();
}

export async function unfollowUser(id) {
    const r = await fetch(`${API_URL}/auth/unfollow/${id}`, { method: "POST", credentials: "include" });
    return r.json();
}

export async function fetchFollowing(id) {
    const r = await fetch(`${API_URL}/auth/is-following/${id}`, { method: "POST", credentials: "include" });
    return r.json();
}


export async function searchUsers(query) {
  const r = await fetch(`${API_URL}/auth/users/${query}`, { credentials: "include" });
  return r.json();
}
