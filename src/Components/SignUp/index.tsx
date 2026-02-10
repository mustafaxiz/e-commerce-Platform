import { Link } from "react-router-dom";
import { LogIn, UserPlus  } from "lucide-react";
import { useState } from "react";
import supabase from "../../Supabase";
import { signUp } from "../../Services/signUp.service";


export default function SignUp() {

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);


const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

   setErrorMessage("");
   setSuccessMessage("");

  if (!email || !username || !password) {
    setErrorMessage("Please fill all fields");
    setLoading(false);
    return;
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
      },
    },
  });

  setLoading(false);

  if (error) {

    const message = error.message.toLowerCase();

  if (error) {
    setErrorMessage(error.message);
    console.error(error);
    return;
    }
  }

 setSuccessMessage("Check your email to confirm your account");

};


return (

  <>
    <div className="flex justify-center mt-12">
      <div className="flex-col justify-center items-center bg-neutral-200 w-fit h-fit border border-gray-300 rounded-xl shadow-md p-6 dark:bg-zinc-800 dark:border-none">
        <h1 className="font-semibold text-3xl text-gray-800 flex justify-center mb-6 dark:text-white">
          <UserPlus className="text-gray-800 dark:text-white mt-2 mr-3" />
          Create Account
        </h1>

        <div className="flex">
          <form className="flex flex-col w-80 gap-3" onSubmit={handleSubmit}>
            <input
              className="p-2 rounded bg-white dark:bg-zinc-700 text-black dark:text-white focus:outline-none"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="p-2 rounded bg-white dark:bg-zinc-700 text-black dark:text-white focus:outline-none"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              className="p-2 rounded bg-white dark:bg-zinc-700 text-black dark:text-white focus:outline-none"
              type = "password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="text-white p-2 mb-2 rounded bg-cyan-500 hover:bg-cyan-600  dark:bg-cyan-700 dark:hover:bg-cyan-800 cursor-pointer">
              Sign up
            </button>


            { errorMessage && ( <p className="text-center text-sm text-red-500">{errorMessage}</p> ) }
            { successMessage && ( <p className="text-center text-sm text-green-500">{successMessage}</p> ) }


           <div className="relative mt-4 mb-1">
            <div className="absolute inset-0 h-[1px] bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 blur-sm"></div>
            <div className="relative h-[1px] bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-500"></div>
              </div>


            <div className="flex flex-col items-center gap-1">
              <p className="text-gray-800 dark:text-white">
                Have an account?
              </p>

              <Link
                to="/SignIn"
                className="text-cyan-600 dark:text-cyan-600"
              >
                Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </>
);
}