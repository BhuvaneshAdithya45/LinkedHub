// src/components/PostCard.jsx
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import avatar from "../assets/profile-avatar.png";
import { Heart, Pencil, Trash2 } from "lucide-react";

const PostCard = ({ post, currentUserId, fetchPosts }) => {
  const { token } = useAuth();
  const [editing, setEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.content);
  const isLiked = post.likes?.includes(currentUserId);
  const isAuthor = post.author?._id === currentUserId;

  const toggleLike = async () => {
    try {
      await axios.patch(
        `/api/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPosts();
    } catch (err) {
      console.error("Like failed:", err);
    }
  };

  const deletePost = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await axios.delete(`/api/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const saveEdit = async () => {
    try {
      await axios.put(
        `/api/posts/${post._id}`,
        { content: editedContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditing(false);
      fetchPosts();
    } catch (err) {
      console.error("Edit failed:", err);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-md hover:shadow-lg transition">
      <div className="flex items-center gap-4 mb-3">
        <img src={avatar} className="w-10 h-10 rounded-full" alt="avatar" />
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">
            {post.author?.name || "Anonymous"}
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(post.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      {editing ? (
        <div>
          <textarea
            className="w-full p-2 border rounded bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white"
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
          />
          <button
            onClick={saveEdit}
            className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Save
          </button>
        </div>
      ) : (
        <p className="text-gray-800 dark:text-gray-200 mb-4">{post.content}</p>
      )}

      <div className="flex items-center gap-4 text-sm">
        <button
          onClick={toggleLike}
          className={`flex items-center gap-1 ${
            isLiked ? "text-red-500" : "text-gray-600 dark:text-gray-300"
          }`}
        >
          <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
          {post.likes?.length || 0} Like{post.likes?.length === 1 ? "" : "s"}
        </button>

        {isAuthor && (
          <>
            <button
              onClick={() => setEditing(!editing)}
              className="text-blue-600 dark:text-blue-400 flex items-center gap-1"
            >
              <Pencil size={16} /> Edit
            </button>
            <button
              onClick={deletePost}
              className="text-red-600 flex items-center gap-1"
            >
              <Trash2 size={16} /> Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PostCard;
