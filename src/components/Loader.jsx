import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#132322]"></div>
    </div>
  );
};

export default Loader;
