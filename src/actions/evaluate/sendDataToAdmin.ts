import { transporter } from "@/src/lib/transpoter";
import { reviewDataWithOtpType } from "@/src/types/evaluate";

export async function sendDataToAdmin(
  reviewDataWithOtp: reviewDataWithOtpType
) {
  const ADMIN_SENDER_EMAIL = process.env.ADMIN_SENDER_EMAIL;
  const ADMIN_RECIVER_EMAIL = process.env.ADMIN_RECIVER_EMAIL;

  const { companyUrl, email, name, title, rating, dateOfExperience, review } =
    reviewDataWithOtp;
  await transporter.sendMail({
    from: ADMIN_SENDER_EMAIL,
    to: ADMIN_RECIVER_EMAIL,
    subject: "📝 New Customer Review Submission",
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; background-color: #ffffff; border-radius: 8px; border: 1px solid #FCD17D;">
      <h2 style="color: #005287;">📬 New Customer Submission</h2>
      <p style="font-size: 15px; color: #333;">Details of the submission are as follows:</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background-color: #f9f9f9;">
          <td style="font-weight: bold; padding: 10px; color: #005287;">Name</td>
          <td style="padding: 10px;">${name}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 10px; color: #005287;">Email</td>
          <td style="padding: 10px;">${email}</td>
        </tr>
        <tr style="background-color: #f9f9f9;">
          <td style="font-weight: bold; padding: 10px; color: #005287;">Company</td>
          <td style="padding: 10px;">${companyUrl}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 10px; color: #005287;">Job Title</td>
          <td style="padding: 10px;">${title}</td>
        </tr>
        <tr style="background-color: #f9f9f9;">
          <td style="font-weight: bold; padding: 10px; color: #005287;">Rating</td>
          <td style="padding: 10px; color: #F47C37;">${rating} / 5</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 10px; color: #005287;">Date of Experience</td>
          <td style="padding: 10px;">${dateOfExperience}</td>
        </tr>
        <tr style="background-color: #f9f9f9;">
          <td style="font-weight: bold; padding: 10px; color: #005287;">Review</td>
          <td style="padding: 10px;">${review}</td>
        </tr>
      </table>

      <p style="margin-top: 30px; font-size: 13px; color: #888;">You received this email because a customer submitted a review.</p>
      <hr style="margin: 32px 0; border: none; border-top: 1px solid #FCD17D;" />
      <p style="font-size: 12px; color: #999; text-align: center;">
        &copy; ${new Date().getFullYear()} Qobotic Software Solutions. All rights reserved.
      </p>
    </div>
  `,
  });
}
