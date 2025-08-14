import React, { useState } from "react";

const Step2 = ({ prevStep }) => {
  const [businessName, setBusinessName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit your form data here
    alert("Form submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4">Step 2: Business Details</h2>
      <input
        type="text"
        placeholder="Enter Business Name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        className="w-full p-2 border rounded mb-4"
        required
      />
      <div className="flex justify-between">
        <button
          type="button"
          onClick={prevStep}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Back
        </button>
        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">
          Submit
        </button>
      </div>
    </form>
  );
};

export default Step2;
