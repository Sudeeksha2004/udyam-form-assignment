import React, { useState } from "react";
import formSchema from "../data/formSchema.json";

export default function UdyamForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // OTP state
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");

  const API_URL = "http://localhost:5001"; // 🔹 Direct backend URL

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateStepBackend = async () => {
    let dataToValidate = {};

    if (step === 1) {
      dataToValidate = {
        aadhaar_number: formData.aadhaar_number,
        entrepreneur_name: formData.entrepreneur_name,
        declaration_consent: formData.declaration_consent || false,
      };
    } else if (step === 2) {
      dataToValidate = {
        aadhaar_number: formData.aadhaar_number,
        entrepreneur_name: formData.entrepreneur_name,
        pan_number: formData.pan_number,
        organisation_type: formData.organisation_type,
        declaration_consent: formData.declaration_consent_pan || false,
      };
    }

    try {
      const response = await fetch(`${API_URL}/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToValidate),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || {});
        return false;
      }

      setErrors({});
      return true;
    } catch (err) {
      setErrors({ general: "Server error during validation" });
      return false;
    }
  };

  const handleGenerateOtp = async () => {
    const valid = await validateStepBackend();
    if (!valid) return;

    try {
      const res = await fetch(`${API_URL}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aadhaar_number: formData.aadhaar_number }),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors({ general: data.message || "Failed to send OTP" });
        return;
      }

      setOtpSent(true);
      alert("OTP sent successfully! Use 123456 for testing.");
    } catch (err) {
      setErrors({ general: "Error sending OTP" });
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await fetch(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aadhaar_number: formData.aadhaar_number,
          otp: otpInput,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setOtpError(data.message || "Invalid OTP");
        return;
      }

      setOtpError("");
      setStep(2); // ✅ Move to PAN step after OTP verification
    } catch (err) {
      setOtpError("Server error during OTP verification");
    }
  };

  const handleSubmitPan = async (e) => {
    e.preventDefault();
    const valid = await validateStepBackend();
    if (!valid) return;

    try {
      const response = await fetch(`${API_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ general: data.message || "Submission failed" });
        return;
      }

      alert(data.message || "Registration successful!");
      setSubmitted(true);
    } catch (err) {
      setErrors({ general: "Server error during submission" });
    }
  };

  const renderField = (field) => {
    switch (field.type) {
      case "text":
        return (
          <input
            type="text"
            name={field.name}
            placeholder={field.placeholder}
            maxLength={field.maxlength}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
        );
      case "checkbox":
        return (
          <input
            type="checkbox"
            name={field.name}
            checked={formData[field.name] || false}
            onChange={(e) => handleChange(field.name, e.target.checked)}
            className="mr-2"
          />
        );
      case "select":
        return (
          <select
            name={field.name}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            {field.options.map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case "radio":
        return (
          <div className="flex gap-4">
            {field.options.map((opt, i) => (
              <label key={i} className="flex items-center">
                <input
                  type="radio"
                  name={field.name}
                  value={opt}
                  checked={formData[field.name] === opt}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="mr-2"
                />
                {opt}
              </label>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-6 bg-green-50 border border-green-300 rounded-lg text-center">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          ✅ Registration Submitted!
        </h2>
        <p>Your Aadhaar and PAN details have been validated and saved.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg border">
        <div className="bg-blue-900 text-white p-4 rounded-t-lg">
          <h1 className="text-xl font-bold">UDYAM REGISTRATION FORM</h1>
        </div>

        {errors.general && (
          <div className="bg-red-100 text-red-700 p-2 text-center">
            {errors.general}
          </div>
        )}

        {step === 1 && (
          <div className="p-6">
            <h2 className="text-lg font-bold mb-4 text-blue-700">
              Step 1: Aadhaar Verification
            </h2>
            {formSchema.step1
              .filter((f) => f.type !== "submit")
              .map((field) => (
                <div key={field.name} className="mb-4">
                  {field.type === "checkbox" ? (
                    <label className="flex items-center">
                      {renderField(field)} {field.label}
                    </label>
                  ) : (
                    <>
                      <label className="block mb-2 font-medium">
                        {field.label}
                      </label>
                      {renderField(field)}
                    </>
                  )}
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}

            {!otpSent ? (
              <button
                type="button"
                onClick={handleGenerateOtp}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Validate & Generate OTP
              </button>
            ) : (
              <div className="mt-4">
                <label className="block mb-2 font-medium">Enter OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                />
                {otpError && (
                  <p className="text-red-500 text-sm mt-1">{otpError}</p>
                )}
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Verify OTP
                </button>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmitPan} className="p-6">
            <h2 className="text-lg font-bold mb-4 text-blue-700">
              Step 2: PAN Validation
            </h2>
            {formSchema.step2
              .filter((f) => f.type !== "submit")
              .map((field) => (
                <div key={field.name} className="mb-4">
                  {field.type === "checkbox" ? (
                    <label className="flex items-center">
                      {renderField(field)} {field.label}
                    </label>
                  ) : (
                    <>
                      <label className="block mb-2 font-medium">
                        {field.label}
                      </label>
                      {renderField(field)}
                    </>
                  )}
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            <div className="flex justify-end mt-6">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
