import { motion } from "framer-motion";
import { IoWalletOutline } from "react-icons/io5";
import { MdOutlineUpdate, MdOutlineCleaningServices } from "react-icons/md";

const Welcome = () => {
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
  const features = [
    {
      icon: IoWalletOutline,
      title: "Affordable & Convenient",
      description: "Access quality toys and books without cluttering your home.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      hoverColor: "hover:bg-emerald-100",
    },
    {
      icon: MdOutlineUpdate,
      title: "Regularly Updated Collection",
      description: "Always something new to discover!",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      hoverColor: "hover:bg-purple-100",
    },
    {
      icon: MdOutlineCleaningServices,
      title: "Hygienic & Safe",
      description: "Well-maintained and sanitized items for your child's safety.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      hoverColor: "hover:bg-blue-100",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-50 to-pink-50">
      <motion.div
        className="container mx-auto px-4 md:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h1
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold baloo-2 text-purple-600 mb-4"
          >
            Welcome to Little Lend Toys and Books Library!
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl text-pink-500 mb-6 baloo-2"
          >
            Bringing Joy and Learning to Every Child
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 space-y-4"
          >
            <p>
              At Little Lend Toys and Books Library, we believe in the magic of
              play and the power of books. Our carefully curated collection of
              toys and books is designed to spark creativity, encourage
              learning, and provide endless hours of fun.
            </p>
            <p>
              Why buy when you can borrow, explore, and enjoy? With our
              hassle-free rental service, you get access to a wide range of
              educational toys, storybooks, and activity sets—perfect for every
              growing mind!
            </p>
          </motion.div>          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className={`flex flex-col items-center text-center p-8 rounded-xl shadow-md ${feature.bgColor} ${feature.hoverColor} transition-all duration-300 border border-gray-100`}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`p-3 bg-white/50 rounded-xl transform group-hover:scale-110 transition-transform duration-300 ${feature.color} mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-slate-800 baloo-2 text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-xl text-purple-600 font-semibold mt-8 baloo-2"
          >
            Join us today and give your little one the joy of learning through
            play!
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Welcome;
