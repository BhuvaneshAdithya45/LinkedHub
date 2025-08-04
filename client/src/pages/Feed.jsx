// src/pages/Feed.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Post from "../components/Post";
import PostCard from "../components/PostCard";
import avatar from "../assets/profile-avatar.png";

const Feed = () => {
  const { token, user, setUser } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBio, setEditingBio] = useState(false);
  const [bioInput, setBioInput] = useState(user?.bio || "");

  const fetchPosts = async () => {
    try {
      const res = await axios.get("/api/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data || []);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateBio = async () => {
    try {
      const res = await axios.put(
        "/api/users/update-bio",
        { bio: bioInput },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data.updatedUser); // Update context
      setEditingBio(false);
    } catch (err) {
      console.error("Bio update failed:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 py-6">
      {/* Left Sidebar - Profile */}
      <div className="md:col-span-1 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md text-center">
        <img
          src={avatar}
          alt="Avatar"
          className="w-20 h-20 mx-auto rounded-full mb-2 border border-gray-300"
        />
        <h2 className="text-lg font-semibold dark:text-white">{user?.name}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>

        {editingBio ? (
          <>
            <textarea
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              className="w-full mt-2 p-2 border rounded text-sm dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={updateBio}
              className="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-sm"
            >
              Save Bio
            </button>
          </>
        ) : (
          <p
            className="mt-2 text-sm text-blue-600 dark:text-blue-400 cursor-pointer"
            onClick={() => setEditingBio(true)}
          >
            {user?.bio || "No bio yet"} ✏️
          </p>
        )}
      </div>

      {/* Middle Column - Feed */}
      <div className="md:col-span-2 space-y-6">
        <Post fetchPosts={fetchPosts} />
        {loading ? (
          <p className="text-center text-gray-500">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-500">No posts found.</p>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              currentUserId={user?._id}
              fetchPosts={fetchPosts}
            />
          ))
        )}
      </div>

      {/* Right Sidebar - News */}
      <div className="md:col-span-1 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
          LinkedHub News
        </h3>
        <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
          <li>🚀 Startups are booming in India</li>
          <li>💻 Developers in demand globally</li>
          <li>🔐 Cybersecurity roles on the rise</li>
          <li>🌍 Remote hiring trends</li>
        </ul>
      </div>
    </div>
  );
};

export default Feed;
