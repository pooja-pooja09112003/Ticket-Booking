import React, { useState } from "react";
import { useBooking } from "../../context/BookingContext";
import { Button } from "../ui/Button";
import { buildBookingSummary, sendConfirmationEmail } from "../../utils/emailMock";

export const PaymentStep: React.FC = () => {
  const booking = useBooking();
  const { selectedMovie, selectedDate, selectedTime, selectedSeats, ticketPrice, goToStep } =
    booking;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!selectedMovie || !selectedDate || !selectedTime || selectedSeats.length === 0) {
    return <p>Please choose movie, time and seats first.</p>;
  }

  const total = ticketPrice * selectedSeats.length;

  const handlePay = async () => {
    setError(null);
    setLoading(true);
    const summary = buildBookingSummary(booking);
    if (!summary) {
      setError("Booking information is incomplete.");
      setLoading(false);
      return;
    }
    try {
      await sendConfirmationEmail(summary);
      goToStep(6);
    } catch (e) {
      setError("Failed to process payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className="step-title">Confirm payment</p>
      <p className="step-subtitle">
        {selectedMovie.title} • {selectedDate} • {selectedTime}
      </p>
      <p className="step-subtitle">
        Seats: {selectedSeats.join(", ")} • Total: <strong>₹{total}</strong>
      </p>

      <Button type="button" onClick={handlePay} disabled={loading}>
        {loading ? "Processing..." : "Payment successful – continue"}
      </Button>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

