import React, { useState } from "react";
import { useBooking } from "../../context/BookingContext";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

const generateOtp = (): string =>
  Math.floor(100000 + Math.random() * 900000).toString();

const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const AuthStep: React.FC = () => {
  const { setUser } = useBooking();

  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address (e.g. yourname@gmail.com).");
      return;
    }
    setLoading(true);
    const otp = generateOtp();
    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, otp })
      });
      if (!res.ok) {
        throw new Error("Failed to send OTP");
      }
      setGeneratedOtp(otp);
      setOtpSent(true);
      setError(null);
    } catch (e) {
      setError("Could not send OTP email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = (value: string) => {
    if (!generatedOtp) return;
    if (value === generatedOtp) {
      setUser({ email });
    } else {
      setError("Incorrect OTP. Please try again.");
    }
  };

  const handleVerifyClick = () => {
    verifyOtp(otpInput);
  };

  return (
    <div>
      <p className="step-title">Enter your email</p>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      {!otpSent ? (
        <Button type="button" onClick={handleSendOtp} disabled={loading}>
          Send OTP
        </Button>
      ) : (
        <>
          <p className="step-subtitle">
            We have sent a 6‑digit code to <strong>{email}</strong>. Enter it
            below to verify.
          </p>
          <Input
            label="Enter OTP"
            value={otpInput}
            onChange={(e) => {
              const onlyDigits = e.target.value.replace(/\D/g, "").slice(0, 6);
              setOtpInput(onlyDigits);
              if (onlyDigits.length === 6) {
                verifyOtp(onlyDigits);
              }
            }}
            placeholder="6-digit code"
          />
          <Button
            type="button"
            onClick={handleVerifyClick}
            disabled={otpInput.length !== 6}
          >
            Verify &amp; Continue
          </Button>
        </>
      )}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

