import React from "react";
import { BookingProvider, useBooking } from "./context/BookingContext";
import { AuthStep } from "./components/steps/AuthStep";
import { LanguageStep } from "./components/steps/LanguageStep";
import { MovieListStep } from "./components/steps/MovieListStep";
import { ShowtimeStep } from "./components/steps/ShowtimeStep";
import { SeatSelectionStep } from "./components/steps/SeatSelectionStep";
import { PaymentStep } from "./components/steps/PaymentStep";
import { SuccessStep } from "./components/steps/SuccessStep";

const StepRouter: React.FC = () => {
  const { currentStep } = useBooking();

  switch (currentStep) {
    case 0:
      return <AuthStep />;
    case 1:
      return <LanguageStep />;
    case 2:
      return <MovieListStep />;
    case 3:
      return <ShowtimeStep />;
    case 4:
      return <SeatSelectionStep />;
    case 5:
      return <PaymentStep />;
    case 6:
      return <SuccessStep />;
    default:
      return <AuthStep />;
  }
};

export const App: React.FC = () => {
  return (
    <BookingProvider>
      <div className="app-root">
        <div className="app-card">
          <h1 className="app-title">Movie Ticket Booking</h1>
          <StepRouter />
        </div>
      </div>
    </BookingProvider>
  );
};

