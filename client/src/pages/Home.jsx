import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load feed.");
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (error) return <div className="text-center text-red-500 p-8">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#0A0A0A] p-6">
      <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-8">
        Community Feed
      </h2>

      <div className="max-w-2xl mx-auto space-y-6">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md transition hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/src/assets/profile-avatar.png"
                alt="user avatar"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{post.author?.name || "Anonymous"}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-200">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
