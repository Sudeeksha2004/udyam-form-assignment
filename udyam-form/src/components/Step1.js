import React, { useState } from "react";

const Step1 = ({ nextStep }) => {
  const [aadhaar, setAadhaar] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add validation here
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4">Step 1: Aadhaar Verification</h2>
      <input
        type="text"
        placeholder="Enter Aadhaar Number"
        value={aadhaar}
        onChange={(e) => setAadhaar(e.target.value)}
        className="w-full p-2 border rounded mb-4"
        required
      />
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        Next
      </button>
    </form>
  );
};

export default Step1;
