const ROWS = ["A", "B", "C", "D", "E", "F"];
const COLUMNS = 10;

export interface SeatInfo {
  id: string;
  isBooked: boolean;
}

export const generateSeats = (bookedSeats: string[] = []): SeatInfo[] => {
  const seats: SeatInfo[] = [];
  for (const row of ROWS) {
    for (let col = 1; col <= COLUMNS; col += 1) {
      const id = `${row}${col}`;
      seats.push({
        id,
        isBooked: bookedSeats.includes(id)
      });
    }
  }
  return seats;
};

export const calculateTotal = (ticketPrice: number, count: number): number =>
  ticketPrice * count;

