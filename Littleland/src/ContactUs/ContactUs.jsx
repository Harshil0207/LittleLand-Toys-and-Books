import { motion } from "framer-motion";
import { IoLocationOutline } from "react-icons/io5";
import { BsTelephone, BsGlobe, BsInstagram } from "react-icons/bs";
import { MdOutlineEmail, MdOutlineAccessTime } from "react-icons/md";
import SubHeader from "@/components/Header/SubHeader";
import { Helmet, HelmetProvider } from "react-helmet-async";
import JoinUs from "@/components/JoinUs/JoinUs";

const ContactUs = () => {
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

  const contactDetails = [
    {
      icon: IoLocationOutline,
      title: "Visit Us",
      text: "First Floor, Green Aristo Residency, Canal Road, Jahangirabad, Surat 395005",
      color: "bg-rose-50",
      hoverColor: "hover:bg-rose-100",
      borderColor: "border-rose-200",
      iconColor: "text-rose-500",
    },
    {
      icon: BsTelephone,
      title: "Call Us",
      text: "9824823222 | 8401302628",
      color: "bg-purple-50",
      hoverColor: "hover:bg-purple-100",
      borderColor: "border-purple-200",
      iconColor: "text-purple-500",
    },
    {
      icon: MdOutlineEmail,
      title: "Email Us",
      text: "littlelendsurat@gmail.com",
      color: "bg-blue-50",
      hoverColor: "hover:bg-blue-100",
      borderColor: "border-blue-200",
      iconColor: "text-blue-500",
    },
    {
      icon: BsGlobe,
      title: "Website",
      text: "https://littlelendtoylib.in/",
      color: "bg-teal-50",
      hoverColor: "hover:bg-teal-100",
      borderColor: "border-teal-200",
      iconColor: "text-teal-500",
    },
    {
      icon: BsInstagram,
      title: "Follow Us",
      text: "little_lend.surat",
      color: "bg-pink-50",
      hoverColor: "hover:bg-pink-100",
      borderColor: "border-pink-200",
      iconColor: "text-pink-500",
    },
    {
      icon: MdOutlineAccessTime,
      title: "Business Hours",
      text: "Monday - Saturday: 9:00 AM - 5:00 PM",
      color: "bg-amber-50",
      hoverColor: "hover:bg-amber-100",
      borderColor: "border-amber-200",
      iconColor: "text-amber-500",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | Little Land Toys</title>
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <SubHeader title="Get in Touch with Us!" />
        <motion.div
          className="flex flex-col bg-slate-50/50 flex-grow"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className="max-w-7xl mx-auto w-full px-4 py-12">
            <motion.div
              className="text-center mb-12 space-y-4"
              variants={itemVariants}
            >
              <p className="text-slate-700 max-w-3xl mx-auto text-lg">
                We&apos;d love to hear from you! Whether you have questions
                about our membership plans, need assistance, or just want to
                learn more about Little Lend Toys and Books Library, feel free
                to reach out.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`group ${detail.color} border-2 ${detail.borderColor} rounded-2xl p-6 transition-all duration-300 ${detail.hoverColor} hover:shadow-lg`}
                  >
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div
                        className={`p-3 bg-white/50 rounded-xl transform group-hover:scale-110 transition-transform duration-300 ${detail.iconColor}`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-slate-800 font-weight-600 text-lg">
                        {detail.title}
                      </h3>
                      <p className="text-slate-600">{detail.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              variants={itemVariants}
              className="w-full h-[400px] rounded-2xl overflow-hidden border-2 border-gray-200"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9136183135397!2d72.77560168622267!3d21.23527373030206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04d5defb069b7%3A0x8e40d94242e7843!2sCutie%20Kidz%20Pre%20School%20%7C%7C%20Best%20Preschool%2C%20Pre%20Primary%20School%2C%20Nursery%20School%2C%20Kindergarten%20School!5e0!3m2!1sen!2sin!4v1738997873889!5m2!1sen!2sin"
                className="w-full h-full"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="text-center mt-12 text-xl text-amber-600 font-weight-500"
            >
              ✨ Join us today and give your child unlimited fun & learning!{" "}
              <br />
              <br />
              <JoinUs />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ContactUs;
