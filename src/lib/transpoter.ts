import { createTransport } from "nodemailer";

export const transporter = createTransport({
  service: "Gmail",
  auth: {
    user: process.env.ADMIN_SENDER_EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});
