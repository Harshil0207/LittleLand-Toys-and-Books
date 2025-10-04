import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaShoppingCart,
  FaTruck,
  FaGamepad,
  FaExchangeAlt,
  FaArrowRight,
} from "react-icons/fa";

const HowItWorksHome = () => {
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
    },
  };

  const steps = [
    {
      icon: FaSearch,
      title: "Browse & Choose",
      description: "Explore our vast collection of toys and books",
      color: "bg-purple-50",
      iconColor: "text-purple-600",
      shadowColor: "shadow-purple-200",
    },
    {
      icon: FaShoppingCart,
      title: "Rent with Ease",
      description: "Pick your perfect rental plan",
      color: "bg-pink-50",
      iconColor: "text-pink-600",
      shadowColor: "shadow-pink-200",
    },
    {
      icon: FaTruck,
      title: "Get It Delivered",
      description: "Convenient delivery to your doorstep",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      shadowColor: "shadow-blue-200",
    },
    {
      icon: FaGamepad,
      title: "Play & Learn",
      description: "Let the fun and learning begin",
      color: "bg-green-50",
      iconColor: "text-green-600",
      shadowColor: "shadow-green-200",
    },
    {
      icon: FaExchangeAlt,
      title: "Return & Refresh",
      description: "Exchange for new toys monthly",
      color: "bg-orange-50",
      iconColor: "text-orange-600",
      shadowColor: "shadow-orange-200",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-white to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold baloo-2 text-purple-700 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 baloo-2 max-w-2xl mx-auto">
            Join our toy library in a few simple steps and give your child
            endless opportunities to learn and play
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
              className={`${step.color} rounded-xl p-6 ${step.shadowColor} shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div
                  className={`p-4 rounded-full ${step.color} ${step.iconColor} flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110`}
                >
                  <step.icon className="text-3xl md:text-4xl" />
                </div>
                <h3 className="text-xl font-semibold baloo-2 text-purple-700">
                  {step.title}
                </h3>
                <p className="text-gray-600 baloo-2">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          {/* <Link
            to="/how-it-works"
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition-colors baloo-2"
          >
            Learn More
            <FaArrowRight />
          </Link> */}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksHome;
