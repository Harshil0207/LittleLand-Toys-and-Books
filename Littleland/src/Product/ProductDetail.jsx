/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import SubHeader from "@/components/Header/SubHeader";
import { FaWhatsapp } from "react-icons/fa";
import { capitalizeWords } from "@/lib/utils";
import { useProduct } from "@/hooks/useProduct";

const ProductDetail = () => {
  const { id, type, category } = useParams();
  const { product } = useProduct(id);
  const [selectedImage, setSelectedImage] = useState();

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const encodedMessage = encodeURIComponent(
    "Hello! I would like to inquire about your toys rental plan. "
  );
  const url = window.location.href;
  const phoneNumber = "919824823222";

  useEffect(() => {
    if (product && Array.isArray(product.images) && product.images.length > 0) {
      setSelectedImage(product.images[0]);
    }
  }, [product]);

  function decodeHtml(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50/30 to-yellow-50/30">
      <SubHeader title={capitalizeWords(type)} />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 py-12"
      >
        {product && (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <motion.div variants={itemVariants} className="flex-1 space-y-4">
              <div className="relative overflow-hidden rounded-2xl bg-white p-2 shadow-xl ring-1 ring-gray-900/5">
                <motion.img
                  src={selectedImage}
                  alt={product?.title}
                  className="w-full object-contain rounded-xl bg-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <div className="flex gap-4 overflow-x-auto py-4">
                {product?.images?.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleImageClick(image)}
                    className={`relative flex-shrink-0 cursor-pointer rounded-lg overflow-hidden ${
                      selectedImage === image ? "ring-2 ring-yellow-500" : ""
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={image}
                      alt={`${product?.title} ${index + 1}`}
                      className="h-20 w-20 object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex-1 space-y-6">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold baloo-2 text-gray-900">
                  {product?.title}
                </h1>
                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">
                    Age: {category}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                </div>
              </div>

              <div className="prose max-w-none space-y-4">
                <div className="bg-white rounded-xl p-6 shadow-lg ring-1 ring-gray-900/5">
                  <h2 className="text-xl font-semibold mb-4 text-gray-900">
                    About this {type === "toys" ? "toy" : "book"}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {product?.description}
                  </p>
                </div>

                {product?.["Key Benefits"] && (
                  <div className="bg-white rounded-xl p-6 shadow-lg ring-1 ring-gray-900/5">
                    <h2 className="text-xl font-semibold mb-4 text-gray-900">
                      Key Benefits
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      {product?.["Key Benefits"].split(".").map(
                        (benefit, index) =>
                          benefit.trim() && (
                            <li key={index} className="leading-relaxed">
                              {benefit.trim()}
                            </li>
                          )
                      )}
                    </ul>
                  </div>
                )}

                <div className="mt-8">
                  <Link
                    to={`https://wa.me/${phoneNumber}?text=${encodedMessage}${url}`}
                    className="inline-flex items-center justify-center w-full px-6 py-4 text-lg font-medium text-white transition-all duration-200 bg-green-500 border border-transparent rounded-xl hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    <FaWhatsapp className="w-6 h-6 mr-2" />
                    Inquire on WhatsApp
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProductDetail;
