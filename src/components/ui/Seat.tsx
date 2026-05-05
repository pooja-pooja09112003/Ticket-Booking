import React from "react";

interface SeatProps {
  id: string;
  isSelected: boolean;
  isBooked: boolean;
  onClick: () => void;
}

export const Seat: React.FC<SeatProps> = ({
  id,
  isSelected,
  isBooked,
  onClick
}) => {
  let className = "seat";
  if (isBooked) className += " seat-booked";
  else if (isSelected) className += " seat-selected";

  return (
    <button
      type="button"
      className={className}
      onClick={!isBooked ? onClick : undefined}
      disabled={isBooked}
    >
      {id}
    </button>
  );
};

