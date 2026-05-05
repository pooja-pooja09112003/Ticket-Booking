require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

const assertMailEnv = (res) => {
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  if (!user || !pass) {
    return res.status(500).json({
      error:
        "Email server is not configured. Create a .env file with MAIL_USER and MAIL_PASS (Gmail App Password), then restart the server."
    });
  }
  return null;
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

app.post("/api/send-otp", async (req, res) => {
  const envError = assertMailEnv(res);
  if (envError) return envError;

  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ error: "Email and OTP are required." });
  }

  try {
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Your movie ticket OTP",
      text: `Your verification code is ${otp}. It will expire in 5 minutes.`
    });
    return res.json({ success: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error sending OTP email", err);
    return res.status(500).json({
      error:
        "Failed to send OTP email. Check MAIL_USER/MAIL_PASS in .env and ensure MAIL_PASS is a Gmail App Password."
    });
  }
});

app.post("/api/send-booking-email", async (req, res) => {
  const envError = assertMailEnv(res);
  if (envError) return envError;

  const { userEmail, movieTitle, date, time, seats, totalAmount } = req.body;
  if (!userEmail || !movieTitle || !date || !time || !seats || !totalAmount) {
    return res.status(400).json({ error: "Missing booking information." });
  }

  const seatList = Array.isArray(seats) ? seats.join(", ") : seats;

  try {
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: userEmail,
      subject: "Your movie ticket booking is confirmed",
      text: `Booking confirmed!\n\nMovie: ${movieTitle}\nDate & time: ${date} at ${time}\nSeats: ${seatList}\nTotal paid: ₹${totalAmount}\n\nThank you for booking with us.`
    });
    return res.json({ success: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error sending booking email", err);
    return res.status(500).json({ error: "Failed to send booking email." });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend email server listening on http://localhost:${PORT}`);
});

