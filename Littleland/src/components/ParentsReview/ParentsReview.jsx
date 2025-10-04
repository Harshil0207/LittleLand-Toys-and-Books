/* eslint-disable react/prop-types */
// import React from "react";

// const ParentsReview = () => {
//   return <div>ParentsReview</div>;
// };

// export default ParentsReview;

import { Marquee } from "../../components/ui/marquee";

const reviews = [
  {
    name: "Urvashi Sen",
    username: "Thane",
    body: "The EleFant brings continuous joy to my kids with a range of toys delivered as per our time and choice.",
    img: "https://cdn.prod.website-files.com/64c7a1340a1dde5bdcaaba79/64cb2766f8541286bb7fed6a_Profile-image.webp",
  },
  {
    name: "Anusha Mishra",
    username: "Mumbai",
    body: "As a busy working mother, managing the mess of toys and finding age-appropriate options was a challenge. Now, my kids get to explore a wide variety of toys without them piling up at home. Plus, the convenience of doorstep delivery and pickup is a game-changer. I highly recommend EleFant to all parents who want to provide their children with a joyful and sustainable playtime experience.",
    img: "https://cdn.prod.website-files.com/64c7a1340a1dde5bdcaaba79/64cb276775a0476a708c8f78_Profile-image.webp",
  },
  {
    name: "Nishtha Das",
    username: "Jaipur",
    body: "Being an EleFant subscriber is a game-changer! No more buying toys that end up unused.",
    img: "https://cdn.prod.website-files.com/64c7a1340a1dde5bdcaaba79/64cb2769af39d5739fcf31ff_Profile-image.webp",
  },
  {
    name: "Deep Gagrani",
    username: "Delhi",
    body: "Being a father of two energetic toddlers, I was always worried about investing in expensive toys that they would outgrow or lose interest in quickly. Thanks to EleFant, I found the perfect solution. Renting toys from EleFant has not only saved us money but also introduced our kids to an incredible range of toys they love.",
    img: "https://cdn.prod.website-files.com/64c7a1340a1dde5bdcaaba79/64cb3f31eb1761e1c20deb84_Profile-image.webp",
  },
];

const ReviewCard = ({ img, name, username, body }) => {
  return (
    <div className="gap-x-6 gap-y-6 flex flex-col items-start max-w-64 md:max-w-64 lg:max-w-[28.125rem] min-h-[16.625rem] p-0">
      <div className="flex flex-row items-start gap-2 rounded-xl p-4 border hover:border-red-500 border-black border-dashed h-full">
        <div className="gap-x-2.5 gap-y-2.5 cursor-pointer flex flex-col justify-start items-start w-full max-w-[28.125rem] pb-1.5">
          <div className="gap-x-4 rounded-xl flex flex-col justify-start items-start w-full px-4  relative">
            <div className="gap-x-1.5 gap-y-1.5 justify-start items-center w-full pt-1 pb-1 flex">
              <img
                className="rounded-full"
                width="48"
                height="48"
                alt=""
                src={img}
              />
              <div className="flex flex-col">
                <figcaption className="text-sm font-medium dark:text-white">
                  {name}
                </figcaption>
                <p className="text-xs font-medium dark:text-white/40">
                  {username}
                </p>
              </div>
            </div>
            <div className="text-xs md:text-xs lg:text-base">{body}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

function ParentsReview() {
  return (
    <div className="py-2 lg:py-20 custom-bg-white border-t-2 border-t-yellow-400">
      <div className="w-full max-w-[73rem] mx-auto">
        <div className="gap-y-8 items-center flex flex-col">
          <div className="text-black my-0 baloo-2 font-weight-600 text-base md:text-2xl lg:text-4xl leading-[3rem] mx-4">
            <h2 className="my-8">What India’s New Parents Are Saying</h2>
          </div>
        </div>
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-background ">
          <Marquee pauseOnHover className="[--duration:20s]">
            {reviews.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
        </div>
      </div>
    </div>
  );
}

export default ParentsReview;
