import { motion } from "framer-motion";
import { IoLibraryOutline, IoWalletOutline } from "react-icons/io5";
import { MdOutlineCleaningServices, MdOutlineEco } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";

const WhyChoose = () => {
  const whyChoose = [
    {
      icon: IoLibraryOutline,
      title: "Wide Variety",
      description: [
        "📚 A diverse collection of books and toys for all age groups",
        "🧩 Educational, interactive, and engaging options available",
      ],
      color: "bg-emerald-50",
      hoverColor: "hover:bg-emerald-100",
      borderColor: "border-emerald-200",
      iconColor: "text-emerald-600",
    },
    {
      icon: IoWalletOutline,
      title: "Budget-Friendly",
      description: [
        "🚀 Enjoy premium-quality toys and books at a fraction of the cost",
        "🔄 Borrow, play, and return—no need to buy and store!",
      ],
      color: "bg-rose-50",
      hoverColor: "hover:bg-rose-100",
      borderColor: "border-rose-200",
      iconColor: "text-rose-600",
    },
    {
      icon: MdOutlineCleaningServices,
      title: "Hygienic & Safe",
      description: [
        "✨ Every item is thoroughly sanitized and well-maintained before lending",
        "✔️ Age-appropriate and child-safe toys for worry-free fun",
      ],
      color: "bg-cyan-50",
      hoverColor: "hover:bg-cyan-100",
      borderColor: "border-cyan-200",
      iconColor: "text-cyan-600",
    },
    {
      icon: MdOutlineEco,
      title: "Eco-Friendly & Clutter-Free",
      description: [
        "♻️ Reduce waste by sharing and reusing toys and books",
        "🏡 Keep your home organized without unnecessary purchases",
      ],
      color: "bg-teal-50",
      hoverColor: "hover:bg-teal-100",
      borderColor: "border-teal-200",
      iconColor: "text-teal-600",
    },
    {
      icon: TbTruckDelivery,
      title: "Convenient & Flexible",
      description: [
        "📦 Easy browsing and seamless rental process",
        "🏠 Choose home delivery or pick up at your convenience",
      ],
      color: "bg-violet-50",
      hoverColor: "hover:bg-violet-100",
      borderColor: "border-violet-200",
      iconColor: "text-violet-600",
    },
  ];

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
    <div className="py-10 lg:py-20 bg-slate-50/50 border-t-2 border-t-yellow-400 lg:px-0 mx-4">
      <div className="mx-auto px-0">
        <div className="w-full max-w-[73rem] m-auto">
          <motion.div
            className="gap-y-8 items-center flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className="text-center space-y-4"
            >
              <h2 className="text-slate-800 my-0 baloo-2 font-weight-600 text-2xl md:text-4xl leading-[3rem]">
                Why Choose Little Lend Toys and Books Library?
              </h2>
              <p className="text-xl md:text-2xl font-weight-500 text-amber-600">
                Smart. Affordable. Fun.
              </p>
              <p className="text-slate-600 max-w-3xl mx-auto text-base md:text-lg">
                At Little Lend Toys and Books Library, we believe in making
                learning and playtime more accessible, convenient, and
                sustainable for every family. Here&apos;s why we&apos;re the
                best choice for your child&apos;s toys and books:
              </p>
            </motion.div>
            <div className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                {whyChoose.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className={`group relative ${item.color} border ${item.borderColor} rounded-2xl p-6 transition-all duration-300 ${item.hoverColor} hover:shadow-lg`}
                    >
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className={`p-3 bg-white/50 rounded-xl transform group-hover:scale-110 transition-transform duration-300 ${item.iconColor}`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-slate-800 baloo-2 text-xl font-weight-600 leading-tight">
                          {item.title}
                        </h3>
                        <div className="space-y-2">
                          {item.description.map((desc, i) => (
                            <p
                              key={i}
                              className="text-slate-600 baloo-2 text-base font-weight-500"
                            >
                              {desc}
                            </p>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <motion.div
              variants={itemVariants}
              className="text-center mt-8 text-lg text-slate-700 font-weight-500 max-w-3xl"
            >
              Join us and give your child the joy of learning through
              play—without the clutter or expense!
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
