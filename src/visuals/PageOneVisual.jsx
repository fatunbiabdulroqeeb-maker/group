import React from "react";
import image from "../assets/Container (3).png"; 

const PageOneVisual = () => {
  return (
   
      <div>
        
        {/* Main Image Container */}
        <div className="w-512.05 h-355.84rounded-3xl overflow-hidden shadow-lg">
          <img 
            src={image}
            alt="" 
            className="w-512.05 h-355.84 object-cover"
          />
        </div>

        

    </div>
  );
};

export default PageOneVisual;