import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import avatar from "../assets/profile-avatar.png";
import PostCard from "../components/PostCard";

const Profile = () => {
  const { user, token } = useAuth();
  const [myPosts, setMyPosts] = useState([]);

  const fetchMyPosts = async () => {
    try {
      const res = await axios.get(`/api/posts/user/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyPosts(res.data);
    } catch (err) {
      console.error("Failed to fetch user posts", err);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchMyPosts();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={avatar}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-blue-500"
          />
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              {user?.name || "Your Name"}
            </h2>
            <p className="text-gray-500 dark:text-gray-300">
              {user?.email || "user@example.com"}
            </p>
            <p className="text-sm text-gray-400 mt-1">Joined: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8">
        <h3 className="text-xl font-semibold text-gray-700 dark:text-white mb-4">
          Your Posts
        </h3>
        {myPosts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-300">You haven’t posted anything yet.</p>
        ) : (
          <div className="grid gap-4">
            {myPosts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                currentUserId={user._id}
                fetchPosts={fetchMyPosts}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
