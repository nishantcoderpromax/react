import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  console.log(props)
  return (
    <div
      id="right"
      className=" p-6 h-full flex flex-nowrap rounded-4xl overflow-x-auto  gap-10 w-2/3"
    >
        {props.users.map(function(elem,idx){
            return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color}></RightCard>
        })}
      
    </div>
  );
};

export default RightContent;
