import React from "react";
import { useBooking } from "../../context/BookingContext";
import { generateSeats, calculateTotal } from "../../utils/seatUtils";
import { Seat } from "../ui/Seat";
import { Button } from "../ui/Button";

const MOCK_BOOKED_SEATS = ["A3", "A4", "B5", "C1", "D7"];

export const SeatSelectionStep: React.FC = () => {
  const {
    selectedMovie,
    selectedDate,
    selectedTime,
    selectedSeats,
    ticketPrice,
    toggleSeat,
    goToStep
  } = useBooking();

  if (!selectedMovie || !selectedDate || !selectedTime) {
    return <p>Please choose movie and showtime first.</p>;
  }

  const seats = generateSeats(MOCK_BOOKED_SEATS);
  const total = calculateTotal(ticketPrice, selectedSeats.length);

  return (
    <div>
      <p className="step-title">Select your seats</p>
      <p className="step-subtitle">
        {selectedMovie.title} • {selectedDate} • {selectedTime}
      </p>
      <div className="seats-legend">
        <span className="legend-item">
          <span className="legend-box available" /> Available
        </span>
        <span className="legend-item">
          <span className="legend-box selected" /> Selected
        </span>
        <span className="legend-item">
          <span className="legend-box booked" /> Booked
        </span>
      </div>
      <div className="seats-grid">
        {seats.map((seat) => (
          <Seat
            key={seat.id}
            id={seat.id}
            isBooked={seat.isBooked}
            isSelected={selectedSeats.includes(seat.id)}
            onClick={() => toggleSeat(seat.id)}
          />
        ))}
      </div>
      <div className="seats-summary">
        <p>
          Tickets: <strong>{selectedSeats.length}</strong>
        </p>
        <p>
          Total: <strong>₹{total}</strong>
        </p>
      </div>
      <Button
        type="button"
        onClick={() => goToStep(5)}
        disabled={selectedSeats.length === 0}
      >
        Continue to payment
      </Button>
    </div>
  );
};

