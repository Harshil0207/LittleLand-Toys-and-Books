import { Link } from "react-router-dom";
import boy1 from "@/assets/boy1.png";
import boy2 from "@/assets/boy2.png";
import boy3 from "@/assets/boy3.png";
import boy4 from "@/assets/boy4.png";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import JoinUs from "../JoinUs/JoinUs";

const Hero = () => {
  const heroContent = [
    {
      bg_color: "custom-bg1",
      image: boy1,
      title: (
        <>
          Rent monthly,
          <br /> Learn daily
        </>
      ),
      description:
        "Premium branded toys sets are delivered at a fraction of the cost, and they are replaced with new toy sets every month.",
    },
    {
      bg_color: "custom-bg2",
      image: boy2,
      title: <>Expert Curated</>,
      description:
        "Purely based on your child's age and development requirement, expert Toys are curated each month with the child psychologist suggestions.",
    },
    {
      bg_color: "custom-bg3",
      image: boy3,
      title: (
        <>
          Toys for Holistic <br /> Development
        </>
      ),
      description:
        "Toys that increase imagination, not screen time. Each set constains 1 STEM toy, 1 Educational toy, 1 Fun toy and a unique book. ",
    },
    {
      bg_color: "custom-bg4",
      image: boy4,
      title: (
        <>
          New toys are added <br /> every month
        </>
      ),
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically change the hero content every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroContent.length);
    }, 5000); // Change content every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [heroContent.length]);

  return (
    <div
      className={`min-h-[80vh] w-full ${heroContent[currentIndex].bg_color}`}
    >
      <div className="container mx-auto h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col lg:flex-row items-center justify-between h-full py-20 px-4 lg:px-16"
          >
            {/* Left side - Text Content */}
            <div className="w-full lg:w-1/2 space-y-8 ">
              <div className="space-y-4">
                <h2 className="text-yellow-400 baloo-2 font-semibold text-3xl md:text-5xl leading-tight">
                  {heroContent[currentIndex].title}
                </h2>
                <div className="text-white baloo-2 text-base md:text-xl">
                  {heroContent[currentIndex].description}
                </div>
              </div>
              <JoinUs />
            </div>

            {/* Right side - Image */}
            <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
              <div className="relative h-[300px] lg:h-[600px] w-full">
                <motion.img
                  key={currentIndex}
                  src={heroContent[currentIndex].image}
                  alt="Hero"
                  className="absolute right-0 bottom-0 h-full w-auto object-contain"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Hero;
