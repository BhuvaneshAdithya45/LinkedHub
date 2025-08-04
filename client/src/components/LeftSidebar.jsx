import { useAuth } from "../context/AuthContext";

export default function LeftSidebar() {
  const { user } = useAuth();

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 text-center">
      <img
        src="/assets/profile-avatar.png"
        className="w-20 h-20 mx-auto rounded-full"
        alt="Profile"
      />
      <h2 className="text-xl font-bold mt-2">{user?.name}</h2>
      <p className="text-sm text-gray-500">{user?.email}</p>
      <p className="text-sm text-blue-500 mt-1">{user?.bio || "No bio yet"}</p>
    </div>
  );
}
