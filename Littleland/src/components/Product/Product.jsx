/* eslint-disable react/prop-types */
import { capitalizeWords } from "@/lib/utils";

const Product = ({ product, selected_category }) => {
  const imageSrc = Array.isArray(product.Image)
    ? product.Image[0]
    : Array.isArray(product.images)
    ? product.images[0]
    : "";

  return (
    <div className="group h-full w-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={imageSrc}
          alt={product.Title || product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h2 className="baloo-2 text-base md:text-lg font-semibold min-h-[3rem] line-clamp-2 text-gray-800 group-hover:text-purple-700 transition-colors duration-300">
          {capitalizeWords(product.Title || product.title)}
        </h2>

        <div className="flex items-center justify-between mt-auto pt-2">
          <p className="baloo-2 text-lg font-bold text-purple-600">
            ₹{Math.round(product.Price ?? product.price ?? 0)}
          </p>
          <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-700">
            Age: {selected_category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;
