// src/components/Post.jsx
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import avatar from "../assets/profile-avatar.png";

const Post = ({ fetchPosts }) => {
  const { token, user } = useAuth();
  const [content, setContent] = useState("");

  const handlePost = async () => {
    if (!content.trim()) return;
    try {
      await axios.post(
        "/api/posts",
        { content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setContent("");
      fetchPosts();
    } catch (err) {
      console.error("Post creation failed:", err);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-4 mb-6 flex gap-4 items-start">
      <img src={avatar} alt="avatar" className="w-10 h-10 rounded-full mt-1" />
      <div className="flex-1">
        <textarea
          className="w-full p-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none resize-none"
          rows="3"
          placeholder="Start a post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="text-right mt-2">
          <button
            onClick={handlePost}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
