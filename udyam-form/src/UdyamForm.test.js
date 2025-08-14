// Mock fetch and alert globally
beforeAll(() => {
  global.fetch = jest.fn();
  global.alert = jest.fn();
});

import { render, screen, fireEvent } from "@testing-library/react";
import UdyamForm from "./components/UdyamForm";

afterEach(() => {
  fetch.mockClear();
  global.alert.mockClear();
});

describe("UdyamForm", () => {
  test("shows error for invalid Aadhaar", async () => {
    render(<UdyamForm />);
    const aadhaarInput = screen.getByPlaceholderText("Your Aadhaar No");
    fireEvent.change(aadhaarInput, { target: { value: "123" } });
    fireEvent.click(screen.getByText(/Validate & Generate OTP/i));

    const error = await screen.findByText(/Invalid Aadhaar number/i);
    expect(error).toBeInTheDocument();
  });

  test("OTP flow enables Step 2", async () => {
    render(<UdyamForm />);

    fireEvent.change(screen.getByPlaceholderText("Your Aadhaar No"), { target: { value: "123456789012" } });
    fireEvent.change(screen.getByPlaceholderText("Name as per Aadhaar"), { target: { value: "Sudeeksha R" } });
    fireEvent.click(screen.getByLabelText(/I, the holder of the above Aadhaar/i));

    fireEvent.click(screen.getByText(/Validate & Generate OTP/i));

    // OTP input appears
    const otpInput = await screen.findByRole("textbox", { name: /Enter OTP/i });
    fireEvent.change(otpInput, { target: { value: "123456" } });
    fireEvent.click(screen.getByText(/Verify OTP/i));

    // Submit button should appear
    expect(screen.getByText(/Submit Form/i)).toBeInTheDocument();
  });

  test("successful submission shows success message", async () => {
    render(<UdyamForm />);
    fireEvent.change(screen.getByPlaceholderText("Your Aadhaar No"), { target: { value: "123456789012" } });
    fireEvent.change(screen.getByPlaceholderText("Name as per Aadhaar"), { target: { value: "Sudeeksha R" } });
    fireEvent.click(screen.getByLabelText(/I, the holder of the above Aadhaar/i));

    fireEvent.click(screen.getByText(/Validate & Generate OTP/i));

    const otpInput = await screen.findByRole("textbox", { name: /Enter OTP/i });
    fireEvent.change(otpInput, { target: { value: "123456" } });
    fireEvent.click(screen.getByText(/Verify OTP/i));

    // Click submit
    fireEvent.click(screen.getByText(/Submit Form/i));

    const success = await screen.findByText(/Form submitted successfully!/i);
    expect(success).toBeInTheDocument();
  });
});
