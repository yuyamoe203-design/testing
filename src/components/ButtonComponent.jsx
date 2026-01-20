import React from "react";

export const ButtonComponent = ({
  onClick,
  word,
  width = "290px",
  height = "40px",
}) => {
  return (
    <div>
      <button
        className="flex justify-center items-center  rounded
         text-white bg-black"
        style={{ width: width, height: height }}
        onClick={onClick}
      >
        {word}
      </button>
    </div>
  );
};
