import {FaStar, FaHeadset, FaLocationArrow,  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt  } from "react-icons/fa";
import { FaInstagram , FaLinkedin, FaFacebook, FaTiktok } from "react-icons/fa";
import {FaXTwitter } from "react-icons/fa6";
import { useState } from "react";
import supabase from "../../Supabase";
import { sendSupportRequest } from "../../Services/support.service";

export default function ContactUs() {


const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [errorMessage, setErrorMessage] = useState("");
const [successMessage, setSuccessMessage] = useState("");
const [loading, setLoading] = useState(false);



const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

 setErrorMessage("");
 setSuccessMessage("");


  if (!name || !email || !message) {
    setErrorMessage("Please fill all fields");
    setLoading(false);
    return;
  }

  const { error } = await sendSupportRequest(name, email, message);

  setLoading(false);

  if (error) {
    setErrorMessage("Something went wrong");
    console.error(error);
  } else {
    setSuccessMessage("Message sent successfully");
    setName("");
    setEmail("");
    setMessage("");
  }
};




  return (
    <>
      <div className="justify-center grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <div className="p-6 ml-16 text-gray-700 dark:text-white">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-white mb-4">
            Contact Us
          </h1>

          <p className="text-xl dark:text-white leading-relaxed">
            We’d love to hear from you. If you have any questions, <br></br>{" "}
            feedback, or need support, please fill out the form.
          </p>

          <div>
            <p className="text-xl mt-8 flex flex-row">
              <FaPhoneAlt className="text-green-400 mt-1 mr-3" />
              <span className="font-semibold mr-2">Phone:</span> +971 506 933
            </p>

            <p className="text-xl flex flex-row mt-3">
              <FaEnvelope className="text-rose-400 mt-1 mr-3" />
              <span className="font-semibold mr-2">Email:</span>{" "}
              support@gmail.com
            </p>

            <p className="text-xl flex flex-row mt-3">
              <FaMapMarkerAlt className="text-red-500 mt-1 mr-3" />
              <span className="font-semibold mr-2">Location:</span> Al ain, UAE
            </p>
          </div>
          



          <div className="relative my-8">
            <div className="absolute inset-0 h-[1px] bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 blur-sm"></div>
            <div className="relative h-[1px] bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-500"></div>
          </div>




          <div>
            <p className="text-xl dark:text-white mt-6 mb-4">Follow us:</p>
            <div className="text-2xl flex gap-8 transition">
              <FaFacebook className="cursor-pointer text-blue-600 hover:text-blue-700 hover:text-3xl" />
              <FaInstagram className="cursor-pointer text-pink-600 hover:text-pink-700 hover:text-3xl" />
              <FaXTwitter className="cursor-pointer text-zinc-800 dark:text-zinc-200 dark:hover:text-white hover:text-3xl" />
              <FaTiktok className="cursor-pointer text-black dark:text-white hover:text-pink-500 hover:text-3xl" />
            </div>
          </div>
        </div>





        <div className=" w-fit h-fit ml-16 mb-12 mt-4 rounded-xl shadow-md p-5 bg-neutral-200 dark:bg-zinc-800 dark:border-none">
          <h1 className="font-semibold text-3xl text-gray-800 flex justify-center mb-6 dark:text-white">
            Request Support
          </h1>

          <div className="flex">
            <form className="gap-3 flex flex-col" onSubmit={handleSubmit}>
              <input
                className="p-2 rounded text-black dark:text-white bg-white dark:bg-zinc-700  focus:outline-none"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="p-2 rounded text-black dark:text-white bg-white dark:bg-zinc-700 focus:outline-none"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <textarea
                className="p-2 rounded w-80 h-32 resize-none text-black dark:text-white bg-white dark:bg-zinc-700 focus:outline-none"
                placeholder="Share your thoughts"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />


              { errorMessage && ( <p className="flex justify-center text-red-500 text-sm">{errorMessage}</p> ) }
              { successMessage && ( <p className="flex justify-center text-green-500 text-sm">{successMessage}</p> ) }


              <button disabled={loading} className={`text-white p-2 mb-2 rounded ${loading ? "bg-gray-400" : "bg-cyan-500 hover:bg-cyan-600  dark:bg-cyan-700 dark:hover:bg-cyan-800"}`}>
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}