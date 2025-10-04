import SubHeader from "@/components/Header/SubHeader";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";

const AboutUs = () => {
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
      title: "Wide Variety",
      description:
        "From educational toys to exciting storybooks, there's something for every child.",
    },
    {
      title: "Budget-Friendly",
      description:
        "Enjoy premium-quality toys and books at a fraction of the cost.",
    },
    {
      title: "Safe & Hygienic",
      description:
        "Every item is carefully cleaned and maintained for your child's safety.",
    },
    {
      title: "Convenient Access",
      description: "Easy browsing and hassle-free rental process.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Little Land Toys</title>
      </Helmet>
      <div className="flex flex-col overflow-hidden">
        <SubHeader title="About Little Lend Toys and Books Library" />
        <motion.div
          className="flex flex-col justify-between items-center py-8 max-w-[73rem] mx-4 md:mx-8 xl:mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true }}
        >
          <motion.div
            variants={itemVariants}
            className="baloo-2 font-weight-400 text-base md:text-xl text-gray-700 space-y-6"
          >
            <h2 className="font-weight-700 text-2xl underline">
              Where Learning Meets Fun!
            </h2>
            <p>
              At <b>Little Lend Toys and Books Library,</b> we are passionate
              about nurturing young minds through play and reading. Our mission
              is to provide children with access to a
              <b>diverse collection of toys and books</b> that inspire
              creativity, learning, and joy—all without the burden of ownership.
            </p>
            <p>
              We understand that kids outgrow their toys and books quickly.
              That's why we offer a{" "}
              <b>smart, sustainable, and affordable solution</b>—borrow, enjoy,
              and return! Our library is designed to{" "}
              <b>
                reduce waste, promote sharing, and encourage lifelong learning.
              </b>
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="w-full mt-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-purple-600 mb-8 text-center baloo-2">
              Why Choose Us?
            </h2>
            <TracingBeam>
              <div className="max-w-2xl mx-auto antialiased pt-4 relative">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="mb-8"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                        <span className="text-lg">✓</span>
                      </div>
                      <h3 className="text-xl font-semibold text-purple-800">
                        {feature.title}
                      </h3>
                    </div>

                    <div className="space-y-4 pl-11">
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all duration-300">
                        <p className="text-gray-700">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TracingBeam>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center mt-12 text-xl text-purple-600 font-semibold baloo-2"
          >
            Join our community and give your child the gift of endless
            exploration and imagination!
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default AboutUs;
