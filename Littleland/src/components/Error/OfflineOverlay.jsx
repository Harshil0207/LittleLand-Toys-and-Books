import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";

const OfflineOverlay = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    if (!animationData) {
      fetch("/404%20Error%20-%20Doodle%20animation.json")
        .then((r) => r.json())
        .then(setAnimationData)
        .catch(() => {});
    }
  }, [animationData]);

  if (isOnline) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-white/90 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        {animationData && <Lottie animationData={animationData} loop autoplay style={{ height: 240 }} />}
        <h2 className="text-xl font-semibold text-gray-800">You're offline</h2>
        <p className="text-gray-600 mt-1">Check your internet connection and try again.</p>
      </div>
    </div>
  );
};

export default OfflineOverlay;


