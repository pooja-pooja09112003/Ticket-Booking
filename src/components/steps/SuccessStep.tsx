import React from "react";
import { useBooking } from "../../context/BookingContext";
import { Button } from "../ui/Button";

const maskEmail = (email: string): string => {
  const [name, domain] = email.split("@");
  if (!domain) return email;
  const visible = name.slice(0, 2);
  return `${visible}***@${domain}`;
};

export const SuccessStep: React.FC = () => {
  const { user, selectedMovie, selectedDate, selectedTime, selectedSeats, ticketPrice, resetBooking } =
    useBooking();

  if (!user || !selectedMovie || !selectedDate || !selectedTime) {
    return <p>Booking information not found.</p>;
  }

  const total = ticketPrice * selectedSeats.length;

  return (
    <div className="success-step">
      <p className="step-title">Booking successful!</p>
      <p className="success-icon">✓</p>
      <p className="step-subtitle">
        Your tickets have been booked and a confirmation email has been sent to{" "}
        <strong>{maskEmail(user.email)}</strong>.
      </p>
      <div className="success-details">
        <p>
          Movie: <strong>{selectedMovie.title}</strong>
        </p>
        <p>
          Date &amp; time:{" "}
          <strong>
            {selectedDate} • {selectedTime}
          </strong>
        </p>
        <p>
          Seats: <strong>{selectedSeats.join(", ")}</strong>
        </p>
        <p>
          Total paid: <strong>₹{total}</strong>
        </p>
      </div>
      <Button type="button" onClick={resetBooking}>
        Book another ticket
      </Button>
    </div>
  );
};

