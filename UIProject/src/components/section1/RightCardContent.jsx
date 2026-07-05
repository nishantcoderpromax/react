import React from "react";
import { MoveUpRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between ">
      <h2 className="bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-bold ">
        {props.id+1}
      </h2>
      <div>
        <p className="font-bold text-white">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum,
          dolor neque. Doloremque nam fuga cum!
        </p>
        <div className="flex justify-between mt-6">
          <button  style={{backgroundColor:props.color}}className= "text-amber-50 font-semibold px-4 py-3 rounded-full text-lg">
            {props.tag}
          </button>
          <button className="bg-amber-950 text-amber-50 font-semibold px-4 py-3 rounded-full text-lg">
            <MoveUpRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
