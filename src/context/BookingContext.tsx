import React, { createContext, useContext, useState, ReactNode } from "react";
import type { Movie } from "../data/movies";

export type BookingStep = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface UserInfo {
  email: string;
}

export interface BookingState {
  user: UserInfo | null;
  language: string | null;
  selectedMovie: Movie | null;
  selectedDate: string | null;
  selectedTime: string | null;
  selectedSeats: string[];
  ticketPrice: number;
  currentStep: BookingStep;
}

interface BookingContextValue extends BookingState {
  setUser: (user: UserInfo) => void;
  setLanguage: (language: string) => void;
  setMovie: (movie: Movie) => void;
  setShowtime: (date: string, time: string) => void;
  toggleSeat: (seatId: string) => void;
  goToStep: (step: BookingStep) => void;
  resetBooking: () => void;
}

const defaultState: BookingState = {
  user: null,
  language: null,
  selectedMovie: null,
  selectedDate: null,
  selectedTime: null,
  selectedSeats: [],
  ticketPrice: 250,
  currentStep: 0
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({
  children
}) => {
  const [state, setState] = useState<BookingState>(defaultState);

  const setUser = (user: UserInfo) =>
    setState((prev) => ({ ...prev, user, currentStep: 1 }));

  const setLanguage = (language: string) =>
    setState((prev) => ({ ...prev, language, currentStep: 2 }));

  const setMovie = (movie: Movie) =>
    setState((prev) => ({ ...prev, selectedMovie: movie, currentStep: 3 }));

  const setShowtime = (date: string, time: string) =>
    setState((prev) => ({
      ...prev,
      selectedDate: date,
      selectedTime: time,
      currentStep: 4
    }));

  const toggleSeat = (seatId: string) =>
    setState((prev) => {
      const exists = prev.selectedSeats.includes(seatId);
      return {
        ...prev,
        selectedSeats: exists
          ? prev.selectedSeats.filter((s) => s !== seatId)
          : [...prev.selectedSeats, seatId]
      };
    });

  const goToStep = (step: BookingStep) =>
    setState((prev) => ({ ...prev, currentStep: step }));

  const resetBooking = () => setState(defaultState);

  const value: BookingContextValue = {
    ...state,
    setUser,
    setLanguage,
    setMovie,
    setShowtime,
    toggleSeat,
    goToStep,
    resetBooking
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextValue => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
};

