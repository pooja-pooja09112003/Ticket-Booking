import React from "react";
import { useBooking } from "../../context/BookingContext";

const buildNextDays = (count: number): string[] => {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toDateString());
  }
  return days;
};

export const ShowtimeStep: React.FC = () => {
  const { selectedMovie, setShowtime } = useBooking();

  if (!selectedMovie) {
    return <p>Please select a movie first.</p>;
  }

  const dates = buildNextDays(7);

  return (
    <div>
      <p className="step-title">
        Select date &amp; time for <span className="highlight">{selectedMovie.title}</span>
      </p>
      <div className="pill-row">
        {dates.map((date) => (
          <div key={date} className="showtime-day">
            <p className="showtime-date">{date}</p>
            <div className="pill-row">
              {selectedMovie.availableShowtimes.map((time) => (
                <button
                  key={`${date}-${time}`}
                  type="button"
                  className="pill"
                  onClick={() => setShowtime(date, time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

