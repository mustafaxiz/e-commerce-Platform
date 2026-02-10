import { useState } from "react";
import type { ProductCardPropsTypes } from "./Product.types";


const ProductCard = (props: ProductCardPropsTypes) => {
  const {
    id,
    title,
    description,
    image,
    fullDescription,
    features,
    specifications,
    usage,
  } = props;

  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div className="p-2 ml-3">
        <div className="w-72 rounded-lg shadow-md border border-gray-300 bg-white dark:bg-zinc-800 dark:border-none">
          <img
            src={image}
            alt={title}
            className="w-full h-52 object-contain rounded-t-md"
          />

          <div className="p-2">
            <h1 className="text-black dark:text-white font-bold ">{title}</h1>
            <p className="text-gray-800 dark:text-white mb-3 mt-1">
              {description}
            </p>

            <button
              onClick={() => setExpanded(true)}
              className={
                "bg-cyan-500 hover:bg-cyan-600 dark:bg-cyan-700 dark:hover:bg-cyan-800 text-white rounded-md p-2 mb-2 w-full cursor-pointer"
              }
            >
              View Details
            </button>
          </div>
        </div>
      </div>



      {expanded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            onClick={() => setExpanded(false)}
            className={"absolute inset-0 bg-zinc-900"}
          ></div>

          <div className="relative bg-neutral-200 dark:bg-zinc-800 w-11/12 md:w-3/4 lg:w-1/2 max-h-[90vh] overflow-y-auto z-10 rounded-lg shadow-md border-2 dark:border-none p-2">
            <img
              src={image}
              alt={title}
              className="w-full h-52 object-contain rounded-t-md"
            />

            <div className="flex flex-col gap-4 p-3">
              <div className="bg-white dark:bg-zinc-700 dark:border-none rounded-xl p-4">
                <h1 className="text-black dark:text-white font-bold ">
                  {title}
                </h1>
                <p className="mb-3 mt-1 text-gray-800 dark:text-white">
                  {fullDescription}
                </p>
              </div>


              <div className="bg-white dark:bg-zinc-700 dark:border-none rounded-xl p-4">
                {features && (
                  <section>
                    <h4 className="font-semibold text-black dark:text-white">
                      Features:
                    </h4>
                    <ul className="list-disc ml-4 mb-2 text-gray-800 dark:text-white">
                      {features.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>



              <div className="bg-white dark:bg-zinc-700 dark:border-none rounded-xl p-4">
                {specifications && (
                  <section>
                    <h4 className="font-semibold text-black dark:text-white">
                      specifications:
                    </h4>
                    <ul className="list-disc ml-4 mb-2 text-gray-800 dark:text-white">
                      {specifications.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>



              <div className="bg-white dark:bg-zinc-700 dark:border-none rounded-xl p-4">
                {usage && (
                  <section>
                    <h4 className="font-semibold text-black dark:text-white">
                      usage:
                    </h4>
                    <ul className="list-disc ml-4 mb-3 text-gray-800 dark:text-white">
                      {usage.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>

            <button
              onClick={() => setExpanded(false)}
              className={"bg-orange-400 hover:bg-orange-500 text-white rounded-md p-2 mt-4 mb-2 w-full cursor-pointer"}>
              Hide Details
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
