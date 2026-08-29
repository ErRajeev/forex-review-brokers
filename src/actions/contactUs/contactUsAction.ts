"use server";

import { transporter } from "@/src/lib/transpoter";

type ContactUsFormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
  token: string;
};
const secretKey = process.env.RECAPTCHA_SECRET_KEY_SERVER!;
const ADMIN_SENDER_EMAIL = process.env.ADMIN_SENDER_EMAIL!;
const ADMIN_RECIVER_EMAIL = process.env.ADMIN_RECIVER_EMAIL!;

export async function contactUsAction(values: ContactUsFormValues) {
  const { name, email, phone, message, token } = values;

  if (!secretKey) {
    throw new Error("Secret Key is missing.");
  }

  if (!token) return { success: false, message: "Invalid Token." };

  if (!name || !email || !phone || !message)
    return { success: false, message: "All fields are required." };

  try {
    const isVerified = await verifyRes(token);

    if (isVerified) {
      const isSent = await sendContactUsEmail(values);
      if (isSent) {
        return { success: true, message: "Form submitted successfully" };
      } else {
        return {
          success: false,
          message: "Failed to send the email. Please try again.",
        };
      }
    }

    return {
      success: false,
      message: "Captcha verification failed. Please try again.",
    };
  } catch (error) {
    console.error("Error in contactUs action:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

async function verifyRes(token: string) {
  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${secretKey}&response=${token}`,
    }
  );
  const { success, score } = await response.json();
  if (success && score > 0.5) return true;
  return false;
}

async function sendContactUsEmail(values: ContactUsFormValues) {
  const { name, email, phone, message } = values;

  if (!ADMIN_SENDER_EMAIL || !ADMIN_RECIVER_EMAIL) {
    throw new Error("Admin email configuration is missing.");
  }
  transporter.sendMail({
    from: ADMIN_SENDER_EMAIL,
    to: ADMIN_RECIVER_EMAIL,
    subject: "Contact Us Form Submission",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; background-color: #ffffff; border-radius: 8px; border: 1px solid #FCD17D;">
        <h2 style="color: #005287;">📬 Contact Us Form Submission</h2>
        <p style="font-size: 15px; color: #333;">Details of the submission are as follows:</p>

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr style="background-color: #f9f9f9;">
            <td style="font-weight: bold; padding: 10px; color: #005287;">Name</td>
            <td style="padding: 10px;">${name || ""}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 10px; color: #005287;">Email</td>
            <td style="padding: 10px;">${email || ""}</td>
          </tr>
          <tr style="background-color: #f9f9f9;">
            <td style="font-weight: bold; padding: 10px; color: #005287;">Phone</td>
            <td style="padding: 10px;">${phone || ""}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 10px; color: #005287;">Message</td>
            <td style="padding: 10px;">${message || ""}</td>
          </tr>
        </table>

        <p style="margin-top: 30px; font-size: 13px; color: #888;">You received this email because a user submitted a contact form.</p>
        <hr style="margin: 32px 0; border: none; border-top: 1px solid #FCD17D;" />
        <p style="font-size: 12px; color: #999; text-align: center;">
          &copy; ${new Date().getFullYear()} Qobotic Software Solutions. All rights reserved.
        </p>
      </div>`,
  });
  return true;
}
