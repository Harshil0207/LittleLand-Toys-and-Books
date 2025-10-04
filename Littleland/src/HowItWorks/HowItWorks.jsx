import { motion } from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import SubHeader from "@/components/Header/SubHeader";
import { FaSearch, FaShoppingCart, FaTruck, FaGamepad, FaExchangeAlt } from "react-icons/fa";

const HowItWorks = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };
  const steps = [
    {
      icon: FaSearch,
      title: "Browse & Choose",
      description:
        "Explore our vast collection of toys, books, puzzles, and activity kits on our website. Select the items your child would love to enjoy.",
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      icon: FaShoppingCart,
      title: "Rent with Ease",
      description:
        "Pick a rental plan that suits your needs. Choose between weekly, bi-weekly, or monthly rental options.",
      color: "bg-pink-50",
      iconColor: "text-pink-600",
    },
    {
      icon: FaTruck,
      title: "Get It Delivered or Pick Up",
      description:
        "Enjoy the convenience of home delivery or visit our library to collect your selected items.",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: FaGamepad,
      title: "Play & Learn",
      description:
        "Let your child engage, explore, and have fun with the borrowed items while developing essential skills.",
      color: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      icon: FaExchangeAlt,
      title: "Return & Refresh",
      description:
        "Once the rental period ends, return the items and borrow new ones! We ensure every toy and book is thoroughly sanitized before the next use.",
      color: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <>
      <Helmet>
        <title>How It Works | Little Land Toys</title>
      </Helmet>
      <div className="flex flex-col overflow-hidden">
        <SubHeader title="Rent. Play. Return. Repeat!" />

        <motion.div
          className="max-w-6xl mx-auto px-4 py-12 md:py-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <p className="text-lg md:text-xl text-gray-700 baloo-2">
              At Little Lend Toys and Books Library, we make borrowing toys and
              books easy and hassle-free! Follow these simple steps to get
              started:
            </p>
          </motion.div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`rounded-2xl p-6 md:p-8 ${step.color} hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1`}
              >                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div className={`p-4 rounded-full ${step.color} ${step.iconColor} flex items-center justify-center`}>
                    <step.icon className="text-3xl md:text-4xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-semibold mb-2 baloo-2 text-purple-700">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 baloo-2">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-16">
            <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4 baloo-2">
                ✨ Flexible. Affordable. Clutter-Free.
              </h3>
              <p className="text-lg md:text-xl baloo-2">
                Give your child a world of learning and fun—join us today!
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default HowItWorks;
