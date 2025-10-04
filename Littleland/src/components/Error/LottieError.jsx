import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";

const LottieError = ({ title = "Something went wrong", description = "Please try again later.", height = 260 }) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/404%20Error%20-%20Doodle%20animation.json")
      .then((r) => r.json())
      .then((json) => {
        if (active) setAnimationData(json);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center gap-4 p-4">
      <div className="w-full max-w-md">
        {animationData && <Lottie animationData={animationData} loop autoplay style={{ height }} />}
      </div>
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      {description && <p className="text-gray-500 text-sm max-w-md">{description}</p>}
    </div>
  );
};

export default LottieError;


