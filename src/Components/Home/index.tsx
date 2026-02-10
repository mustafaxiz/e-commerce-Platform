import { FaShippingFast, FaStar, FaCheckCircle, FaHeadset, FaShoppingBag, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
    
      <div className="dark:text-white grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 ml-8 mr-8">
    
        <div className="rounded-[14px] shadow-md border border-gray-300 bg-white dark:bg-zinc-800 dark:border-none mr-2">
          <div className="flex flex-col items-center text-center p-6">
            <h1 className="flex text-3xl mb-6 font-semibold tracking-wide">
              <FaShoppingBag className="text-2xl text-cyan-500 dark:text-cyan-500 mt-1 mr-4" />
              Smart Shopping Made Simple
            </h1>

            <p className="text-lg font-medium leading-7 mb-6 text-gray-700 dark:text-gray-300 font-sans">
              Find useful tools and everyday items to enhance productivity,
              style, and convenience. Designed for your modern lifestyle.
            </p>

            <div className="flex gap-4">
              <button className="px-6 py-3 text-white rounded-lg bg-cyan-500 hover:bg-cyan-600  dark:bg-cyan-700 dark:hover:bg-cyan-800">
                <Link to="/Container">Shop Now</Link>
              </button>
            </div>
          </div>
        </div>




        <div className="rounded-xl shadow-md border border-gray-300 bg-white dark:bg-zinc-800 dark:border-none">
          <div className="flex flex-col text-center items-center p-6">
            <h2 className="text-3xl mb-6 flex font-semibold tracking-wid">
              <FaStar className="text-2xl text-yellow-500 mt-2 mr-4" />
              Products You’ll Love
            </h2>

            <p className="text-lg font-medium leading-7 mb-6 text-gray-700 dark:text-gray-300">
              Check out a curated selection of laptops, smartwatches, backpacks,
              and earbuds. Practical designs for work, study, and daily life
            </p>

            <button className="px-6 py-3 border border-cyan-500 text-cyan-500 rounded-lg hover:bg-cyan-50">
              <Link to="/Container">View Categories</Link>
            </button>
          </div>
        </div>




        <div className="mb-8 rounded-xl shadow-md border border-gray-300 bg-white dark:bg-zinc-800 dark:border-none mr-2">
          <div className="flex flex-col text-center items-center p-6">
            <h2 className="text-3xl mb-6 flex font-semibold tracking-wide">
              <FaSearch className="text-cyan-500 text-2xl mt-2 mr-4 dark:text-cyan-500" />
              Not sure which product suits you
            </h2>

            <p className="text-lg font-medium leading-7 mr-2 text-gray-700 dark:text-gray-300">
              Explore features, specifications, and usage details to find the
              perfect match for your needs
            </p>
          </div>
        </div>




        <div className="mb-8 rounded-xl shadow-md border border-gray-300 bg-white dark:bg-zinc-800 dark:border-none">
          <div className="flex flex-col items-center p-6 mt-3">
            <h2 className="text-3xl mb-6 font-semibold tracking-wide">
              Why Choose Our Store{" "}
            </h2>

            <ul className="flex text-center gap-4 text-xl">
              <li className="text-lg font-medium leading-7 flex text-gray-700 dark:text-gray-300">
                <FaShippingFast className="text-green-500 dark:text-green-400 text-xl mt-1 mr-2" />
                Fast Delivery
              </li>

              <li className="text-lg font-medium leading-7 flex text-gray-700 dark:text-gray-300">
                <FaCheckCircle className="text-cyan-500 text-xl mt-1 mr-2" />
                Trusted Products
              </li>

              <li className="text-lg font-medium leading-7 flex text-gray-700 dark:text-gray-300">
                <FaHeadset className="text-purple-500 dark:text-purple-400 text-xl mt-1 mr-2" />
                Customer Support
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
