// help.jsx - Fixed version
import React from "react";
import assets from "../assets/assets";
import Card from "./Card";
import { servicesData } from "./Services.js";

const Help = () => {
  return (
    <div className="flex flex-col items-center relative">
      <h1 className="text-4xl text-gray-800 font-semibold mb-2">How can we help?</h1>
      <p className="text-gray-500 max-w-xl text-center pt-10">
        From strategy to execution, we craft digital solutions that move your
        business forward
      </p>
      <img
        src={assets.bgImage2}
        className="absolute -top-150 -left-50 -z-1"
        alt=""
      />

      {/* Added grid layout for better card arrangement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
        {servicesData.map((service) => (
          <Card key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default Help;
