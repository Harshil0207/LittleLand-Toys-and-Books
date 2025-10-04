import home from "@/assets/home.svg";
import clock from "@/assets/clock.svg";
import money from "@/assets/money.svg";
import headphone from "@/assets/headphone.svg";
import librarian from "@/assets/librarian.webp";
import { Link } from "react-router-dom";

const Librarian = () => {
  return (
    <>
      <div className="bg-[#e6dceb]">
        <div className="w-full max-w-[73rem] mx-auto ">
          <div className="gap-x-4 flex flex-row justify-between items-center h-full">
            <div className="self-center w-[36rem]">
              <div className="gap-x-8 gap-y-8 flex flex-col justify-center items-center xl:items-start">
                <div className="gap-x-0 gap-y-2 flex flex-col justify-center text-left self-start items-start py-16">
                  <h2 className="text-black my-0 baloo-2 font-weight-600 text-4xl">
                    Be Little Land Toys and Books Librarian
                  </h2>
                  <div className="text-black baloo-2 text-2xl font-weight-500">
                    Meet Sneha, a working mother who became one of the EleFant
                    Librarians and found financial freedom while bringing smiles
                    to young hearts!
                  </div>
                  <div className="gap-x-4 gap-y-4 rounded-md flex flex-col justify-center items-start w-full">
                    <div className="text-[#3a3b3c] baloo-2 font-weight-600 text-xl">
                      Our vision: To be India’s largest fleet of women
                      entrepreneurs.
                    </div>
                    <div className="gap-x-4 gap-y-4 grid grid-cols-2 auto-cols-fr justify-between items-center w-full">
                      <div className="gap-x-2 gap-y-2 bg-white rounded-md flex flex-col justify-center items-start w-full h-full p-4 self-start">
                        <img
                          src={home}
                          alt=""
                          className="object-cover w-8 h-8 align-middle max-w-full inline-block"
                        />
                        <div className="text-[#3a3b3c] baloo-2 font-weight-500 text-xl">
                          Work from the comfort of your home.
                        </div>
                      </div>

                      <div className="gap-x-2 gap-y-2 bg-white rounded-md flex flex-col justify-center items-start w-full h-full p-4 self-start">
                        <img
                          src={clock}
                          alt=""
                          className="object-cover w-8 h-8 align-middle max-w-full inline-block"
                        />
                        <div className="text-[#3a3b3c] baloo-2 font-weight-500 text-xl">
                          Work for less than 2 hours a day.
                        </div>
                      </div>

                      <div className="gap-x-2 gap-y-2 bg-white rounded-md flex flex-col justify-center items-start w-full h-full p-4 self-start">
                        <img
                          src={money}
                          alt=""
                          className="object-cover w-8 h-8 align-middle max-w-full inline-block"
                        />
                        <div className="text-[#3a3b3c] baloo-2 font-weight-500 text-xl">
                          Risk-free guaranteed monthly returns.
                        </div>
                      </div>

                      <div className="gap-x-2 gap-y-2 bg-white rounded-md flex flex-col justify-center items-start w-full h-full p-4 self-start">
                        <img
                          src={headphone}
                          alt=""
                          className="object-cover w-8 h-8 align-middle max-w-full inline-block"
                        />
                        <div className="text-[#3a3b3c] baloo-2 font-weight-500 text-xl">
                          Continuous support and training.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex mb-8 text-center mr-auto self-start justify-center items-center w-full">
                  <Link
                    to={"/"}
                    className="bg-[#f2bb4f] text-black rounded-md flex-none p-5 px-8 baloo-2 text-xl font-weight-600 no-underline"
                  >
                    Become Little Land Toys and Books Librarian
                  </Link>
                </div>
              </div>
            </div>
            <div className=" self-end flex w-[40rem] justify-end items-end">
              <img src={librarian} alt="" className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Librarian;
