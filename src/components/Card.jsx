import React from "react";

const Card = ({ service }) => {
  const [position] = React.useState({ x: 0, y: 0 });
  return (
    <div className="relative overflow-hidden max-w-lg m-2 rounded-xl border border-gray-200 shadow-2xl shadow-gray-100">
      <div
        className="pointer-events-none blur-2xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-lighten opacity-70"
        style={{ top: position.y - 150, left: position.x - 150 }}
      ></div>

      <div className="flex items-center gap-10 p-8 hover:p-7.5 hover:m-0.5 transition-all rounded-[10px] bg-white z-10 relative hover:cursor-pointer">
        <div className="bg-blue-100 rounded-full">
          <img
            src={service.icon}
            alt=""
            className="max-w-24 bg-white rounded-full m-2"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-700">{service.title}</h3>
          <p className="text-sm mt-2 text-gray-500">{service.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
