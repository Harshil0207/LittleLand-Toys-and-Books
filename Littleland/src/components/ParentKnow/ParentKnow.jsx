import { motion } from "framer-motion";
import story1 from "@/assets/story1.webp";
import story2 from "@/assets/story2.webp";
import story3 from "@/assets/story3.webp";
import story4 from "@/assets/story4.webp";

const ParentKnow = () => {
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

  const story = [
    {
      image: story1,
      title: "Cherishing Your Kids Special Day With Their Ultimate Faves",
      description:
        "Make your child's special day unforgettable by celebrating with everything they love! From their favorite toys and games to their most-loved treats and activities, we help you create magical moments that they'll treasure forever.",
      color: "bg-pink-50",
      shadowColor: "shadow-pink-200",
    },
    {
      image: story2,
      title: "What Are the Best Toys for Child Development?",
      description:
        "Choosing the right toys can play a crucial role in a child's growth and development. Explore the top toys that are designed to stimulate cognitive, emotional, and physical development in children.",
      color: "bg-blue-50",
      shadowColor: "shadow-blue-200",
    },
    {
      image: story3,
      title: "How Do Toys Impact a Child's Learning?",
      description:
        "Toys play a significant role in a child's learning and development. They foster creativity, enhance problem-solving skills, and promote cognitive, emotional, and social growth.",
      color: "bg-yellow-50",
      shadowColor: "shadow-yellow-200",
    },
    {
      image: story4,
      title: "Build Worlds, Collect Pieces With Your Young Ones",
      description:
        "Create magical worlds and unforgettable memories with your young ones by building and collecting pieces together. Through imaginative play and collaborative activities, you can nurture their creativity.",
      color: "bg-green-50",
      shadowColor: "shadow-green-200",
    },
    {
      image: story2,
      title: "The Joys of Being a Parent: A Guide to Parenting",
      description:
        "Discover the fulfilling and heartwarming journey of parenthood. This guide provides valuable insights and tips for nurturing, supporting, and raising your children.",
      color: "bg-purple-50",
      shadowColor: "shadow-purple-200",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-white to-yellow-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold baloo-2 text-yellow-600 mb-4">
            You Should Know These as Parents
          </h2>
          <p className="text-lg text-gray-600 baloo-2 max-w-2xl mx-auto">
            Discover essential parenting insights and tips to help your children
            grow, learn, and thrive
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {story.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${item.color} rounded-xl p-6 transition-all duration-300 hover:shadow-lg ${item.shadowColor} group cursor-pointer`}
            >
              <div className="space-y-4">
                <div className="relative h-48 rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-yellow-600 transition-colors duration-300 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 line-clamp-3">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ParentKnow;
