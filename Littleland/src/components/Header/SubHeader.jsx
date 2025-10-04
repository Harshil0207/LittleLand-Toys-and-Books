/* eslint-disable react/prop-types */
import boy1 from "@/assets/boy1.png";
import boy4 from "@/assets/boy3.png";
import { motion } from "framer-motion";
const SubHeader = ({ title }) => {
  return (
    <div className="w-full h-[150px] lg:h-[350px] custom-bg3">
      <div className="flex flex-row h-full items-center justify-between px-8 baloo-2 text-xl md:text-3xl lg:text-5xl font-weight-600 text-black pt-8 lg:pt-28 text-center">
        <motion.div
          initial={{ opacity: 0.0, x: -150 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="h-full hidden lg:block"
        >
          <img src={boy1} alt="" className="object-cover h-full" />
        </motion.div>
        <div className="text-white text-center w-full lg:-mt-10"> {title}</div>
        <motion.div
          initial={{ opacity: 0.0, x: 150 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="h-full hidden lg:block"
        >
          <img src={boy4} alt="" className="object-cover h-full " />
        </motion.div>
      </div>
    </div>
  );
};

export default SubHeader;
