import React from "react";
import { useBooking } from "../../context/BookingContext";
import { Button } from "../ui/Button";

const LANGUAGES = ["English", "Hindi", "Tamil", "Telugu", "Kannada"];

export const LanguageStep: React.FC = () => {
  const { setLanguage } = useBooking();

  return (
    <div>
      <p className="step-title">Select your language</p>
      <div className="pill-row">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            type="button"
            className="pill"
            onClick={() => setLanguage(lang)}
          >
            {lang}
          </button>
        ))}
      </div>
      <Button type="button" onClick={() => setLanguage("English")}>
        Skip &amp; Continue (English)
      </Button>
    </div>
  );
};

