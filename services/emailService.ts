import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail", // Or SMTP
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendTicketEmail = async (to: string, booking: any) => {
  try {
    const info = await transporter.sendMail({
      from: '"Abhizu Flights" <noreply@abhizu.com>',
      to,
      subject: `Your Flight Ticket - ${booking.pnr}`,
      text: `Your booking is confirmed. PNR: ${booking.pnr}. Flight: ${booking.flight.flightNumber}.`,
      html: `
        <h1>Booking Confirmed</h1>
        <p>PNR: <b>${booking.pnr}</b></p>
        <p>Flight: ${booking.flight.flightNumber}</p>
        <p>Thank you for booking with us.</p>
      `,
    });
    console.log("Email sent: %s", info.messageId);
  } catch (error) {
    console.error("Email error:", error);
  }
};
