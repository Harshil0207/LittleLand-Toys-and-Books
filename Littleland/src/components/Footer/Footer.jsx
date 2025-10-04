import { Link } from "react-router-dom";
import { IoBriefcaseOutline, IoLocationOutline } from "react-icons/io5";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import imgInsta from "@/assets/insta_qr.jpeg";
import { motion } from "framer-motion";

const Footer = () => {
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
    <>
      <motion.footer 
        className="w-full border-t-2 border-yellow-500 bg-gradient-to-b from-slate-50/50 to-slate-100/50"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-[73rem] mx-auto py-12 p-4">
          <motion.div 
            className="flex flex-col items-center justify-center gap-6"
            variants={itemVariants}
          >
            <div className="font-Sagobi text-3xl md:text-4xl text-center font-medium text-[#F2BB4F]">
              <span className="text-[#f7b0d2]">Little Land</span>{" "}
              <span className="text-[#b2b0d5]">Toys and Books</span>{" "}
              <span className="text-[#fdb6ad]">Library</span>
            </div>
            <div className="baloo-2 font-weight-500 text-xl md:text-2xl text-amber-600 text-center max-w-2xl">
              Join Little Land Toys and Books community today and embrace the
              future of play!
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12 md:p-8"
            variants={itemVariants}
          >
            <div className="hidden md:block">
              <img src={imgInsta} alt="Instagram QR Code" className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300" />
            </div>

            <motion.div 
              className="flex flex-col gap-y-4 text-sm md:text-base"
              variants={itemVariants}
            >
              <div className="baloo-2 font-weight-700 text-amber-600 text-base md:text-2xl pb-2 text-center md:text-start">
                Quick Links
              </div>
              <Link to={"/"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                Home
              </Link>
              <Link to={"/product/toys"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                Toys
              </Link>
              <Link to={"/plans"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                Plans
              </Link>
              <Link to={"/contact-us"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                Contact
              </Link>
              <Link to={"/about-us"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                About
              </Link>
            </motion.div>

            <motion.div 
              className="flex flex-col gap-y-4 text-sm md:text-base"
              variants={itemVariants}
            >
              <div className="baloo-2 font-weight-700 text-amber-600 text-base md:text-2xl pb-2 text-center md:text-start">
                Help
              </div>
              <Link to={"/contact-us"} className="text-center md:text-start hover:text-red-400 transition-colors duration-200">
                Get in Touch
              </Link>
              <Link
                to={"/terms-and-conditions"}
                className="text-center md:text-start hover:text-red-400 transition-colors duration-200"
              >
                Terms and Condition
              </Link>
            </motion.div>

            <motion.div 
              className="flex flex-col gap-y-4 text-sm md:text-base"
              variants={itemVariants}
            >
              <div className="baloo-2 font-weight-700 text-amber-600 text-base md:text-2xl pb-2 text-center md:text-start">
                Reach us
              </div>
              <div className="flex no-underline items-start gap-x-2 group">
                <div className="pt-1 text-amber-600 group-hover:text-red-400 transition-colors duration-200">
                  <IoBriefcaseOutline className="w-5 h-5" />
                </div>
                <div className="text-sm md:text-base max-w-48 group-hover:text-red-400 transition-colors duration-200">
                  Little Land Toys and Books Library
                </div>
              </div>
              <div className="flex no-underline items-start gap-x-2 group">
                <div className="pt-1 text-amber-600 group-hover:text-red-400 transition-colors duration-200">
                  <IoLocationOutline className="w-5 h-5" />
                </div>
                <div className="text-sm md:text-base max-w-48 pt-0 group-hover:text-red-400 transition-colors duration-200">
                  Green Aristo Residency, B.R. Park, road Canal road, near New D
                  Mart, jahangirabad, Surat, Gujarat 395005
                </div>
              </div>
              <div className="flex no-underline items-start gap-x-2 group">
                <div className="pt-1 text-amber-600 group-hover:text-red-400 transition-colors duration-200">
                  <HiOutlineDevicePhoneMobile className="w-5 h-5" />
                </div>
                <div className="text-sm md:text-base max-w-48 pt-0 group-hover:text-red-400 transition-colors duration-200">
                  +91 98248 23222
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <motion.div 
          className="font-baloo text-sm md:text-base text-slate-600 text-center border-t-2 border-yellow-500 py-4 bg-slate-50"
          variants={itemVariants}
        >
          Copyright © SSVL TECHNOLOGIES PRIVATE LIMITED All Rights Reserved
        </motion.div>
      </motion.footer>
    </>
  );
};

export default Footer;
