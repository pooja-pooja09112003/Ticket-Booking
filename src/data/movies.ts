export interface Movie {
  id: string;
  title: string;
  language: string;
  posterUrl: string;
  rating: string;
  availableShowtimes: string[];
}

export const movies: Movie[] = [
  {
    id: "m1",
    title: "Galaxy Warriors",
    language: "English",
    posterUrl:
      "https://images.pexels.com/photos/799131/pexels-photo-799131.jpeg?auto=compress&w=400",
    rating: "U/A",
    availableShowtimes: ["10:00", "13:00", "16:00", "19:00"]
  },
  {
    id: "m2",
    title: "Love in Mumbai",
    language: "Hindi",
    posterUrl:
      "https://images.pexels.com/photos/799116/pexels-photo-799116.jpeg?auto=compress&w=400",
    rating: "U",
    availableShowtimes: ["09:30", "12:30", "18:00", "21:30"]
  },
  {
    id: "m3",
    title: "Chennai Expressway",
    language: "Tamil",
    posterUrl:
      "https://images.pexels.com/photos/799158/pexels-photo-799158.jpeg?auto=compress&w=400",
    rating: "U/A",
    availableShowtimes: ["11:15", "14:30", "17:45", "22:00"]
  }
];

