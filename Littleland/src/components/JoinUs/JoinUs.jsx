import React from "react";
import { Link } from "react-router-dom";

const JoinUs = () => {
  return (
    <>
      <div>
        <Link
          to="https://forms.gle/ziSwhTGUkeo5WUhc8"
          target="_blank"
          className="inline-block bg-[#f2bb4f] text-black rounded-full px-8 py-3 baloo-2 text-lg md:text-xl font-semibold hover:bg-yellow-400 transition-colors"
        >
          Join Us
        </Link>
      </div>
    </>
  );
};

export default JoinUs;
