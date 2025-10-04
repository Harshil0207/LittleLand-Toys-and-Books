import { useMemo, useState, useEffect } from "react";
import Product from "@/components/Product/Product";
import { useNavigate, useParams } from "react-router-dom";
import SubHeader from "@/components/Header/SubHeader";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";

const ProductList = () => {
  const { products, loading } = useProducts();
  const { categories, subcategories } = useCategories();
  const [selected_category, setSelected_Category] = useState("0-2 Years");
  const [selected_subcategory, setSelected_subcategory] = useState("Toys");
  const { category } = useParams();
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedSubcategoryTab, setSelectedSubcategoryTab] = useState(0);

  // Build dynamic tabs from API data
  const formatAgeLabel = (value) => {
    const v = String(value || "")
      .toLowerCase()
      .replace(/\s*-\s*/g, "-")
      .trim();
    if (!v) return "";
    // Expect db like "0-2 years" → UI "0-2 Years"
    if (v.endsWith("years")) {
      const range = v.replace(/\s*years$/, "");
      return `${range.trim()} Years`;
    }
    return v
      .replace(/\byears\b/i, "Years")
      .replace(/\s+/g, " ")
      .replace(/\s*-\s*/g, "-")
      .replace(/^(\d+-\d+)(.*)$/i, (_, g1, rest) => `${g1}${rest ? ` ${rest.trim()}` : ""}`)
      .replace(/\b(\w)/g, (s) => s.toUpperCase());
  };

  const categoryTabs = (Array.isArray(categories) ? categories : [])
    .map((c) => formatAgeLabel(c?.age))
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const subcategoryTabs = Array.from(
    new Set((Array.isArray(subcategories) ? subcategories : []).map((s) => s?.name).filter(Boolean))
  );

  // Subcategories that actually have products for the selected category
  const filteredSubcategoryTabs = useMemo(() => {
    const normalize = (value) =>
      String(value || "")
        .toLowerCase()
        .replace(/\s*-\s*/g, "-")
        .replace(/\s+/g, " ")
        .trim();
    const desiredAge = normalize(selected_category);
    const available = new Set();
    (Array.isArray(products) ? products : []).forEach((p) => {
      const pAge = normalize(p?.categoryId?.age ?? p?.categoryId);
      if (pAge === desiredAge) {
        const subName = String(p?.subcategoryId?.name ? p?.subcategoryId?.name : p?.subcategoryId || "").trim();
        if (subName) available.add(subName);
      }
    });
    return Array.from(available);
  }, [products, selected_category]);

  // Effective lists with fallbacks for rendering
  const effectiveCategoryTabs = categoryTabs.length
    ? categoryTabs
    : ["0-2 Years", "2-5 Years", "5-8 Years", "8-12 Years"];
  const effectiveSubcategoryTabs = filteredSubcategoryTabs;

  // Clamp selected indices when tab counts change to avoid indicator misalignment
  useEffect(() => {
    if (selectedTab >= effectiveCategoryTabs.length) {
      setSelectedTab(0);
      setSelected_Category(effectiveCategoryTabs[0]);
    }
  }, [effectiveCategoryTabs, selectedTab]);

  useEffect(() => {
    if (effectiveSubcategoryTabs.length === 0) return;
    if (selectedSubcategoryTab >= effectiveSubcategoryTabs.length) {
      setSelectedSubcategoryTab(0);
      setSelected_subcategory(effectiveSubcategoryTabs[0]);
    }
  }, [effectiveSubcategoryTabs, selectedSubcategoryTab]);

  // Keep selectedTab in sync with selected_category and available category tabs
  useEffect(() => {
    const idx = effectiveCategoryTabs.findIndex((c) => c === selected_category);
    if (idx === -1 && effectiveCategoryTabs.length > 0) {
      setSelectedTab(0);
      setSelected_Category(effectiveCategoryTabs[0]);
    } else if (idx !== -1 && idx !== selectedTab) {
      setSelectedTab(idx);
    }
  }, [effectiveCategoryTabs, selected_category]);

  // Keep selectedSubcategoryTab in sync with selected_subcategory and available subcategory tabs
  useEffect(() => {
    if (effectiveSubcategoryTabs.length === 0) {
      if (selected_subcategory !== "") {
        setSelected_subcategory("");
        setSelectedSubcategoryTab(0);
      }
      return;
    }
    const idx = effectiveSubcategoryTabs.findIndex((s) => s === selected_subcategory);
    if (idx === -1) {
      setSelected_subcategory(effectiveSubcategoryTabs[0]);
      setSelectedSubcategoryTab(0);
    } else if (idx !== selectedSubcategoryTab) {
      setSelectedSubcategoryTab(idx);
    }
  }, [effectiveSubcategoryTabs, selected_subcategory]);

  // Initialize subcategory based on URL category parameter
  useEffect(() => {
    if (category) {
      if (category === "Toys") {
        setSelected_subcategory("Toys");
        setSelectedSubcategoryTab(0);
      } else if (category === "Books") {
        setSelected_subcategory("Books");
        setSelectedSubcategoryTab(1);
      }
    }
  }, [category]);

  // Auto-select subcategory if only one is available (from API)
  useEffect(() => {
    if (effectiveSubcategoryTabs.length === 1) {
      setSelected_subcategory(effectiveSubcategoryTabs[0]);
      setSelectedSubcategoryTab(0);
    }
  }, [effectiveSubcategoryTabs]);

  const handleCategoryClick = (e, index) => {
    setSelected_Category(e.target.id);
    setSelectedTab(index);
  };

  const handleSubcategoryClick = (e, index) => {
    setSelected_subcategory(e.target.id);
    setSelectedSubcategoryTab(index);
  };

  const navigate = useNavigate();

  const handleRedirect = (id) => {
    navigate(`/product-details/${selected_subcategory.toLowerCase()}/${selected_category}/${id}`);
  };

  const data = useMemo(() => {
    if (!Array.isArray(products)) return [];

    const normalize = (value) =>
      String(value || "")
        .toLowerCase()
        .replace(/\s*-\s*/g, "-") // unify hyphen spacing like "0 - 2" -> "0-2"
        .replace(/\s+/g, " ")
        .trim();

    const desiredSubcategory = normalize(selected_subcategory);
    const desiredAge = normalize(selected_category);

    return products
      .filter((p) => {
        const subcategoryValue = normalize(
          p?.subcategoryId?.name ?? p?.subcategoryId
        );
        const categoryAgeValue = normalize(
          p?.categoryId?.age ?? p?.categoryId
        );
        return (
          subcategoryValue === desiredSubcategory &&
          categoryAgeValue === desiredAge
        );
      })
      .map((p) => ({
        _id: p._id,
        Title: p.title,
        Price: p.price,
        Image: Array.isArray(p.images) ? p.images : [],
      }));
  }, [products, selected_category, selected_subcategory]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <>
      <Helmet>
        <title>
          {selected_subcategory || "Products"} | Little Land Toys
        </title>
      </Helmet>
      <div className="flex flex-col">
        <SubHeader title={`Rent a ${selected_subcategory || "Product"}`} />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col gap-8 justify-between items-center py-12 bg-gradient-to-br from-white via-purple-50/30 to-yellow-50/30"
        >
          <div className="w-full max-w-[73rem] mx-4 lg:mx-auto">
            <div className="flex items-center justify-between mt-2">
              <h2 className="baloo-2 text-xl md:text-2xl font-semibold text-gray-800">
                Explore {selected_subcategory || "Products"}
              </h2>
              {!loading && (
                <span className="text-sm text-gray-500">
                  Showing {data.length} item{data.length !== 1 ? "s" : ""}
                </span>
              )}
            </div>
            <motion.div
              variants={itemVariants}
              className="relative w-full flex flex-row md:max-w-[44rem] mx-auto mt-6 h-12 border border-yellow-400/30 rounded-full items-center bg-white shadow-lg shadow-yellow-100/50 p-1 overflow-hidden"
            >
              <motion.div
                className="absolute top-1 bottom-1 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-yellow-400 to-yellow-500"
                animate={{
                  left: `calc(${selectedTab * (100 / effectiveCategoryTabs.length)}% + 4px)`,
                  right: `calc(${(100 - (selectedTab + 1) * (100 / effectiveCategoryTabs.length))}% + 4px)`
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
              {effectiveCategoryTabs.map(
                (age, index) => (
                  <motion.div
                    key={age}
                    className={`flex h-full baloo-2 font-medium text-lg rounded-full transition-all duration-300 p-2 md:px-6 text-center items-center flex-1 z-8 relative ${
                      selected_category === age
                        ? "text-white"
                        : "text-gray-700 hover:text-gray-900"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <button
                      id={age}
                      className="w-full text-center text-sm md:text-base"
                      onClick={(e) => handleCategoryClick(e, index)}
                    >
                      {age}
                    </button>
                  </motion.div>
                )
              )}
            </motion.div>
            {/* Subcategory Tabs - Show only if at least one subcategory has products */}
            {effectiveSubcategoryTabs.length > 0 && (
              <motion.div
                variants={itemVariants}
                className="relative w-full flex flex-row md:max-w-[24rem] mx-auto mt-6 h-12 border border-blue-400/30 rounded-full items-center bg-white shadow-lg shadow-blue-100/50 p-1 overflow-hidden"
              >
                <motion.div
                  className="absolute top-1 bottom-1 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-pink-400 to-pink-500"
                  animate={{
                    left: `calc(${selectedSubcategoryTab * (100 / effectiveSubcategoryTabs.length)}% + 4px)`,
                    right: `calc(${(100 - (selectedSubcategoryTab + 1) * (100 / effectiveSubcategoryTabs.length))}% + 4px)`
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
                {effectiveSubcategoryTabs.map(
                  (subcategory, index) => (
                    <motion.div
                      key={subcategory}
                      className={`flex h-full baloo-2 font-medium text-lg rounded-full transition-all duration-300 p-2 md:px-6 text-center items-center flex-1 z-8 relative ${
                        selected_subcategory === subcategory
                          ? "text-white"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        id={subcategory}
                        className="w-full text-center text-sm md:text-base"
                        onClick={(e) => handleSubcategoryClick(e, index)}
                      >
                        {subcategory}
                      </button>
                    </motion.div>
                  )
                )}
              </motion.div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-white rounded-2xl shadow-md overflow-hidden">
                    <div className="aspect-square bg-gray-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-4 bg-gray-100 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : data.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center mt-16 py-12 px-4 bg-white/70 rounded-2xl border border-yellow-100">
                <div className="text-2xl baloo-2 font-semibold text-gray-800">No items found</div>
                <p className="text-gray-500 mt-2">Try a different age range or category.</p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5  md:gap-7 mr-4 ml-4 mt-12"
              >
                {data.map((item, index) => (
                  <motion.button
                    key={item._id || index}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRedirect(item._id)}
                    className="transform-gpu text-left"
                  >
                    <Product
                      product={item}
                      selected_category={selected_category}
                      selected_subcategory={selected_subcategory}
                    />
                  </motion.button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ProductList;
