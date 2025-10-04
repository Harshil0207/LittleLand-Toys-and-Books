import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import {
  PiBookOpenTextFill,
  PiBooksFill,
  PiPaintBrushBroadFill,
  PiGameControllerFill,
  PiHouseFill,
  PiMusicNotesFill,
  PiPersonSimpleRunFill,
  PiBrainFill,
} from "react-icons/pi";

const OurCollection = () => {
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
  const books = [
    {
      Icon: PiBookOpenTextFill,
      title: "Storybooks",
      description: "Classic tales, bedtime stories, and adventure books",
      color: "bg-blue-50",
      hoverColor: "hover:bg-blue-100",
      borderColor: "border-blue-200",
      iconColor: "text-blue-500",
    },
    {
      Icon: PiBooksFill,
      title: "Educational Books",
      description: "Science, math, language, and general knowledge books",
      color: "bg-purple-50",
      hoverColor: "hover:bg-purple-100",
      borderColor: "border-purple-200",
      iconColor: "text-purple-500",
    },
    {
      Icon: PiPaintBrushBroadFill,
      title: "Activity & Coloring Books",
      description: "Fun-filled books to enhance creativity and learning",
      color: "bg-green-50",
      hoverColor: "hover:bg-green-100",
      borderColor: "border-green-200",
      iconColor: "text-green-500",
    },
  ];
  const toys = [
    {
      Icon: PiBrainFill,
      title: "Educational Toys",
      description: "STEM kits, building blocks, and problem-solving games",
      color: "bg-yellow-50",
      hoverColor: "hover:bg-yellow-100",
      borderColor: "border-yellow-200",
      iconColor: "text-yellow-600",
    },
    {
      Icon: PiHouseFill,
      title: "Pretend Play & Role-Playing",
      description: "Dollhouses, kitchen sets, and tool kits",
      color: "bg-pink-50",
      hoverColor: "hover:bg-pink-100",
      borderColor: "border-pink-200",
      iconColor: "text-pink-500",
    },
    {
      Icon: PiMusicNotesFill,
      title: "Musical & Sensory Toys",
      description: "Interactive sound and touch-based learning toys",
      color: "bg-indigo-50",
      hoverColor: "hover:bg-indigo-100",
      borderColor: "border-indigo-200",
      iconColor: "text-indigo-500",
    },
    {
      Icon: PiPersonSimpleRunFill,
      title: "Outdoor & Active Play",
      description: "Sports sets, ride-ons, and balance games",
      color: "bg-orange-50",
      hoverColor: "hover:bg-orange-100",
      borderColor: "border-orange-200",
      iconColor: "text-orange-500",
    },
  ];
  const CategorySection = ({ title, items }) => (
    <motion.div variants={itemVariants} className="w-full">
      {" "}
      <motion.h3
        className="text-2xl font-semibold baloo-2 text-purple-700 mb-6 text-center relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 100,
        }}
      >
        <span className="relative inline-block">
          {title}
          <motion.div
            className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
        </span>
      </motion.h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className={`${item.color} ${item.hoverColor} border-2 ${item.borderColor} rounded-xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg`}
            whileHover={{
              scale: 1.02,
              y: -5,
              transition: {
                type: "spring",
                stiffness: 300,
              },
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`p-3 rounded-full ${item.color} transition-all duration-300 group-hover:scale-110`}
              >
                <item.Icon
                  className={`text-2xl md:text-3xl ${item.iconColor} transition-transform duration-300 group-hover:rotate-12`}
                />
              </div>
              <h4 className="text-lg font-semibold baloo-2 text-purple-700 group-hover:text-purple-800 transition-colors duration-300">
                {item.title}
              </h4>
            </div>
            <p className="text-gray-600 baloo-2">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold baloo-2 text-purple-700 mb-4">
            A Treasure Trove of Fun & Learning!
          </h2>
          <p className="text-lg text-gray-600 baloo-2 max-w-3xl mx-auto">
            At Little Lend Toys and Books Library, we offer a diverse and
            carefully curated collection to engage young minds and make learning
            exciting. Whether your child loves storybooks, puzzles, or
            interactive toys, we have something for every age and interest!
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12 max-w-7xl mx-auto"
        >
          {" "}
          <CategorySection title="Books Collection" items={books} />
          <CategorySection title="Toys Collection" items={toys} />
          <motion.div
            variants={itemVariants}
            className="text-center space-y-8 mt-16"
          >
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold baloo-2 text-purple-700 mb-4">
                🔄 New Additions Regularly!
              </h3>
              <p className="text-lg text-gray-700 baloo-2">
                We keep our collection updated so your child always has
                something new and exciting to explore!
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-xl text-purple-700 baloo-2 font-semibold">
                ✨ Borrow. Play. Return. Repeat! Let's make learning fun
                together.
              </p>
              <Link
                to="/product/toys"
                className="inline-flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition-colors baloo-2"
              >
                Explore Collection
                <FaArrowRight />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurCollection;
