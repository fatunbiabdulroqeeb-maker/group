import React, { useState } from "react";

const InputField = ({ label, ...props }) => {
  return (
    <div className="mb-3">
      <label className="text-sm font-semibold">{label}</label>
      <input
        {...props}
      
      />
    </div>
  );
};

export default InputField;