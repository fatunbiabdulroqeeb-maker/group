import React, { useState } from "react";

const SocialButton = ({ label, icon }) => {
  return (
    <button className="flex items-center justify-center gap-2 border p-2 rounded-lg">
      <img src={icon} alt={label} className="w-4 h-4" />
      {label}
    </button>
  );
};

export default SocialButton;