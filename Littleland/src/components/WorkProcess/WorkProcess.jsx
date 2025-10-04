import imgSelectToy from "@/assets/select_toy.png";
import imgSubscribe from "@/assets/subscribe.png";
import imgDelivery from "@/assets/delivery_package.png";
import imgReturn from "@/assets/Package.png";

const WorkProcess = () => {
  const workList = [
    {
      image: imgSelectToy,
      title: "Select a Toy set",
      description: "Choose from our expertly curated toy sets worth 8000+",
    },
    {
      image: imgSubscribe,
      title: "Subscribe to Little Land Toys and Books Library",
      description:
        "Subscribe to Little Land Toys and Books Library starting at just 999/month. ",
    },
    {
      image: imgDelivery,
      title: "Receive box full of fun",
      description:
        "Receive the box at your doorstep. Learn for a month and then exchange it for a new toy set.",
    },
    {
      image: imgReturn,
      title: "Return & Repeat",
      description:
        "Keep the magic of play alive in your child. Return the toys they no longer need and surprise them with a new set of toys to reignite their excitement.",
    },
  ];
  return (
    <>
      <div className="py-20 custom-bg-white border-t-2 border-t-yellow-400 px-4">
        <div className="mx-auto text-[#18191a] px-0">
          <div className="w-full max-w-[73rem] m-auto">
            <div className="gap-y-8 items-center flex flex-col w-full">
              <div className="text-black my-0 baloo-2 font-weight-600 text-4xl leading-[3rem]">
                <h2>Work Process</h2>
              </div>
              <div className="overflow-x-scroll lg:overflow-x-hidden w-full items-start">
                <div className="w-[1024px] h-[320px] lg:h-full lg:w-full md:h-full md:w-full">
                  {/* <div className="flex space-x-4 px-6 md:px-24 lg:px-0 flex-nowrap"> */}
                  <div className="w-full h-full flex lg:grid md:grid gap-2 md:gap-4 lg:grid-rows-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-cols-fr px-6 md:px-24 lg:px-0">
                    {workList.map((item, index) => (
                      <div
                        key={index}
                        className="max-md:w-[350px] max-md:h-[300px] gap-x-4 gap-y-4 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm hover:border-red-500 border-black border-dashed shadow-lg rounded-2xl border flex flex-col justify-start items-center p-2 lg:p-6"
                      >
                        <img
                          src={item.image}
                          alt=""
                          className="gap-x-0 gap-y-0 object-cover justify-center items-center w-28 lg:w-40 h-auto flex"
                        />
                        <div className="gap-x-2 gap-y-2 flex flex-col justify-center items-center text-center w-full">
                          <div className="text-black baloo-2 text-base lg:text-xl font-weight-600 leading-9">
                            {item.title}
                          </div>
                          <div className="text-[#626262] baloo-2 text-sm lg:text-base font-weight-500 leading-5 lg:leading-7">
                            {item.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WorkProcess;
