import React from "react";

const SectionTitle = () => {
  return (
    <div className="text-black  flex justify-between items-center max-w-7xl mx-auto">
      <div className="flex  gap-4">
        <img
          src="https://pixner.net/sbidu/main/assets/images/auction/02.png"
          alt=""
        />
        <div>
          <h3 className="text-3xl font-semibold">Antique</h3>
          <span>We offer affordable Vehicles</span>
        </div>
      </div>
      <button className="border-1 cursor-pointer hover:bg-green-400 hover:text-white  px-6  py-2  rounded-2xl w-fit h-fit ">
        View All
      </button>
    </div>
  );
};

export default SectionTitle;