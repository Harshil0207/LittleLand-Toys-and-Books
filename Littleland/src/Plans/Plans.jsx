import SubHeader from "@/components/Header/SubHeader";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";
import { GiToyMallet, GiBabyBottle, GiBookCover } from "react-icons/gi";
import { IoGiftOutline } from "react-icons/io5";
import { MdGavel } from "react-icons/md";
import { TracingBeam } from "@/components/ui/tracing-beam";

const termsAndConditions = [
  {
    title: "Subscription and Payment",
    items: [
      "Subscription fees are non-refundable and must be paid in advance",
      "Subscribers can rent up to the allowed number of toys/books as per their selected plan",
    ],
  },
  {
    title: "Item Care and Return Policy",
    items: [
      "All items must be returned in good condition",
      "Late returns will be charged ₹50 per day per item",
      "Customers must ensure toys/books are kept clean and maintained",
    ],
  },
  {
    title: "Damage and Loss Policy",
    items: [
      "If an item is damaged, the customer must pay a compensation fee equal to the MRP value of the item and has to keep the item with themselves",
      "If an item is lost, the customer must pay the full replacement cost",
      {
        subtitle: "In case of non-payment for damage/loss:",
        subitems: [
          "The customer's subscription will be suspended immediately",
          "The customer will not be allowed to rent further items until payment is made",
          "Legal action may be taken if necessary",
        ],
      },
    ],
  },
  {
    title: "Security Deposit",
    items: [
      "A refundable security deposit as per your selected plan will be required at the start of the subscription",
      "The deposit will be used to cover any unpaid dues related to lost or damaged items",
    ],
  },
  {
    title: "Cancellation",
    items: [
      "Customers can cancel their subscription anytime, but no refunds will be issued for the current month",
      "All rented items must be returned within 48 hours of cancellation",
    ],
  },
  {
    title: "Legal Terms",
    items: [
      "Customers who repeatedly fail to return items or make payments for lost/damaged items may be permanently blacklisted from using the service",
      "In cases of non-payment, the company reserves the right to take legal action",
      "By subscribing, the customer agrees to these Terms & Conditions",
      "The company reserves the right to update these terms at any time",
    ],
  },
];

const Plans = () => {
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

  const priceList = [
    {
      planTitle: "Silver",
      planFee: "₹1300",
      // discountedPrice: "₹999",
      calc: "((₹350/weeks) * 4)",
      deposit: "₹1000",
      toyandbooks: "2 Toys or 2 Books or Mix of 2 per week",
      pickup: "4 times exchange in one Month with 4 times free Delivery",
      color: "from-pink-500 to-rose-500",
      worthAmount: "₹6,000",
      savings: "₹4,700",
      discount: (
        <>
          A child can enjoy the toys worth{" "}
          <span className="font-semibold">₹6000</span> in only{" "}
          <span className="font-semibold">₹1300</span> in a month which saves{" "}
          <span className="font-semibold">₹4700</span> from buying. Get the plan
          at discounted pr ice with only{" "}
          <span className="font-semibold">₹999.</span>
        </>
      ),
    },
    {
      planTitle: "Golden",
      planFee: "₹2000",
      // discountedPrice: "₹1,599",
      calc: "((₹500/weeks) * 4)",
      deposit: "₹1500",
      toyandbooks: "2 Toys or 2 Books or Mix of 2 per week",
      pickup: "4 times exchange in one Month with 4 times free Delivery",
      color: "from-yellow-500 to-orange-500",
      worthAmount: "₹12,000",
      savings: "₹10,000",
      discount: (
        <>
          A child can enjoy the toys worth{" "}
          <span className="font-semibold">₹12000</span> in only{" "}
          <span className="font-semibold">₹2000</span> in a month which saves{" "}
          <span className="font-semibold">₹10000</span> from buying. Get the
          plan at discounted pr ice with only{" "}
          <span className="font-semibold">₹1599</span>.
        </>
      ),
    },
    {
      planTitle: "Platinum",
      planFee: "₹3000",
      // discountedPrice: "₹2,499",
      calc: "((₹750/weeks) * 4)",
      deposit: "₹2000",
      toyandbooks: "2 Toys or 2 Books or Mix of 2 per week",
      pickup: "4 times exchange in one Month with 4 times free Delivery",
      color: "from-green-500 to-teal-500",
      worthAmount: "₹24,000",
      savings: "₹21,000",
      discount: (
        <>
          A child can enjoy the toys worth{" "}
          <span className="font-semibold">₹24000</span> in only{" "}
          <span className="font-semibold">₹3000</span> in a month which saves{" "}
          <span className="font-semibold">₹21000</span> from buying. Get the
          plan at discounted pr ice with only{" "}
          <span className="font-semibold">₹2499.</span>
        </>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>Subscription Plans | Little Land Toys</title>
      </Helmet>
      <div className="flex flex-col overflow-hidden">
        <SubHeader title="Subscription Plans" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-gradient-to-br from-white to-purple-50 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-bold baloo-2 text-purple-800 mb-4"
            >
              Choose Your Perfect Plan
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Flexible subscription options to match your family's needs
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center gap-8 items-stretch"
          >
            {priceList.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] min-w-[320px]"
              >
                <div className="h-full relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div
                    className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${plan.color}`}
                  />

                  <div className="p-6">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold baloo-2 text-gray-800 mb-2">
                        {plan.planTitle}
                      </h3>
                      <div className="flex items-baseline justify-center gap-2">
                        {/* <span className="text-lg text-gray-500 line-through">
                          {plan.planFee}
                        </span> */}
                        <span
                          className={`text-4xl font-bold baloo-2 bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`.replace(
                            "'",
                            "&apos;"
                          )}
                        >
                          {plan.planFee}
                        </span>
                        <span className="text-gray-500">/month</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{plan.calc}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          Refundable Deposit: {plan.deposit}
                        </p>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4 space-y-2">
                        <p className="text-sm text-purple-900">
                          {plan.discount}
                        </p>
                        <p className="text-xs text-purple-600 font-medium">
                          Validity till 30th May
                        </p>
                      </div>
                      <div className="h-px bg-gray-200" />{" "}
                      <div className="space-y-3">
                        {" "}
                        <div className="bg-purple-50 rounded-xl p-4 space-y-3">
                          <h4 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                            <span className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                              <IoGiftOutline className="w-4 h-4" />
                            </span>
                            What You Get
                          </h4>
                          <div className="space-y-3">
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 border border-purple-100 hover:border-purple-200 transition-colors">
                              <p className="text-gray-700 text-sm flex items-center gap-2">
                                <span className="w-6 h-6 bg-purple-100/50 rounded-full flex items-center justify-center text-purple-600">
                                  <GiToyMallet className="w-4 h-4" />
                                </span>
                                {plan.toyandbooks.split(" or ")[0]}
                              </p>
                            </div>
                            <div className="flex items-center justify-center gap-2 text-sm text-purple-600">
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></span>
                              <span className="font-medium">OR</span>
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></span>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 border border-purple-100 hover:border-purple-200 transition-colors">
                              <p className="text-gray-700 text-sm flex items-center gap-2">
                                <span className="w-6 h-6 bg-purple-100/50 rounded-full flex items-center justify-center text-purple-600">
                                  <GiBookCover className="w-4 h-4" />
                                </span>
                                {plan.toyandbooks.split(" or ")[1]}
                              </p>
                            </div>
                            <div className="flex items-center justify-center gap-2 text-sm text-purple-600">
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></span>
                              <span className="font-medium">OR</span>
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></span>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 border border-purple-100 hover:border-purple-200 transition-colors">
                              <p className="text-gray-700 text-sm flex items-center gap-2">
                                <span className="w-6 h-6 bg-purple-100/50 rounded-full flex items-center justify-center text-purple-600">
                                  <GiBabyBottle className="w-4 h-4" />
                                </span>
                                {plan.toyandbooks.split(" or ")[2]}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-px bg-gray-200" />
                      <div className="text-center">
                        <p className="text-sm text-gray-600">{plan.pickup}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}{" "}
          </motion.div>
        </div>

        {/* Terms & Conditions */}
        <motion.div className="max-w-4xl mx-auto mt-20 px-4">
          <motion.div
            variants={itemVariants}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold baloo-2 text-purple-800">
              Terms & Conditions
            </h2>
            <p className="text-lg text-gray-600">
              Please read these terms carefully before subscribing
            </p>
          </motion.div>{" "}
          <motion.div variants={containerVariants} className="space-y-4">
            <TracingBeam>
              {" "}
              <div className="max-w-2xl mx-auto antialiased pt-4 relative">
                {termsAndConditions.map((section, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="mb-8"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                        <MdGavel className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-semibold text-purple-800">
                        {section.title}
                      </h3>
                    </div>

                    <div className="space-y-4 pl-11">
                      {section.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="bg-white rounded-xl p-6 shadow-sm border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all duration-300"
                        >
                          {typeof item === "string" ? (
                            <p className="text-gray-700">{item}</p>
                          ) : (
                            <div className="space-y-3">
                              <p className="font-medium text-purple-900">
                                {item.subtitle}
                              </p>
                              <div className="space-y-2">
                                {item.subitems.map((subitem, subIndex) => (
                                  <p
                                    key={subIndex}
                                    className="text-gray-600 pl-4 border-l-2 border-purple-200"
                                  >
                                    • {subitem}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </TracingBeam>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Plans;

{
  /* <div key={index} className="offers relative rounded-lg">
              <div className="head font-bold text-xl">{list.planFee}</div>
              <h3 className="price mt-30">{list.planTitle}</h3>
              <small>Refundable Deposit: {list.deposit}</small>
              <p>Total number of 4 Toys</p>
              <p>OR</p>
              <p>Total number 4 Books</p>
              <p>OR</p>
              <p>Mix of 4 Items</p>
            </div> */
}
