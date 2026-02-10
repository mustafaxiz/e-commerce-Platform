import { FaUserCircle } from 'react-icons/fa'
import { LogOut } from "lucide-react";
import { useAuth } from "../../Context/AuthContext";
import { useEffect, useState } from "react";
import supabase from "../../Supabase";

export default function Profile() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error(error);
      } else {
        console.log("PROFILE DATA:", data);
        setProfile(data);
      }

      setLoading(false);
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return (
      <div className="text-gray-800 dark:text-white text-xl flex justify-center items-center">
        Loading profile...
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-center mt-12">
        <div className="flex flex-col w-fit h-fit border border-neutral-300 bg-neutral-100 dark:bg-zinc-800 dark:border-none rounded-xl shadow-md p-12 pt-12">

          <h1 className="font-semibold text-3xl text-gray-800 flex justify-center dark:text-white">
            <FaUserCircle className="text-3xl text-gray-400 mt-2 mr-3" />
            {profile?.username}
          </h1>

          <div className="relative mt-8 mb-12">
            <div className="absolute inset-0 h-[1px] bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 blur-sm"></div>
            <div className="relative h-[1px] bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-500"></div>
          </div>

          <div className='flex flex-col items-center gap-12 text-lg font-semibold text-gray-800 dark:text-white'>

          <p>
            Email: {user?.email}
          </p>

          <p>
            Joined: {profile?.created_at}
          </p>
          </div>


          <button
            onClick={logout}
            className="mt-10 w-full text-red-500 hover:text-red-600 dark:text-red-500 hover:dark:text-red-600 flex justify-center p-2 rounded-lg cursor-pointer"
          >
          <LogOut className='mr-3 text-xs' />
            Logout
          </button>
          </div>
      </div>
    </>
  );
}
