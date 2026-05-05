import type { BookingState } from "../context/BookingContext";

export interface BookingSummary {
  userEmail: string;
  movieTitle: string;
  date: string;
  time: string;
  seats: string[];
  totalAmount: number;
}

export const buildBookingSummary = (
  state: BookingState
): BookingSummary | null => {
  if (
    !state.user ||
    !state.selectedMovie ||
    !state.selectedDate ||
    !state.selectedTime ||
    state.selectedSeats.length === 0
  ) {
    return null;
  }

  const totalAmount = state.ticketPrice * state.selectedSeats.length;

  return {
    userEmail: state.user.email,
    movieTitle: state.selectedMovie.title,
    date: state.selectedDate,
    time: state.selectedTime,
    seats: state.selectedSeats,
    totalAmount
  };
};

export const sendConfirmationEmail = async (
  summary: BookingSummary
): Promise<void> => {
  const response = await fetch("/api/send-booking-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(summary)
  });

  if (!response.ok) {
    throw new Error("Failed to send booking confirmation email");
  }
};

