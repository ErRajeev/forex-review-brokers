"use server";

import { generateOtp } from "@/src/lib/generateOtp";
import { transporter } from "@/src/lib/transpoter";
import {
  OtpStoreType,
  reviewDataType,
  reviewDataWithOtpType,
} from "@/src/types/evaluate";
import { sendDataToAdmin } from "./sendDataToAdmin";

const otpStore: OtpStoreType[] = [];

const ADMIN_SENDER_EMAIL = process.env.ADMIN_SENDER_EMAIL;

async function createReview({ reviewData }: { reviewData: reviewDataType }) {
  const { companyUrl, email, name } = reviewData;

  if (!companyUrl) {
    return {
      success: false,
      message: "Invalid company",
    };
  }
  if (!email) {
    return { success: false, message: "Please enter email" };
  }

  try {
    const res = await sendAndSaveOtp(email, name);
    if (res) return { success: true, message: `OTP sent to ${email}` };
  } catch (error) {
    console.error("Error sending OTP:", error);
    return {
      success: false,
      message: "Failed to send OTP",
    };
  }
}

const sendAndSaveOtp = async (email: string, name: string) => {
  const OTP = generateOtp();
  await transporter.sendMail({
    from: ADMIN_SENDER_EMAIL,
    to: email,
    subject: "🔐 Your OTP Verification Code",
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border-radius: 8px; padding: 24px; background-color: #ffffff; border: 1px solid #FCD17D;">
      <h2 style="color: #005287;">Hello ${name},</h2>
      <p style="font-size: 16px; color: #333;">
        Please use the OTP below to verify your identity:
      </p>
      <div style="text-align: center; margin: 32px 0;">
        <span style="display: inline-block; background-color: #F47C37; color: white; font-size: 24px; font-weight: bold; padding: 14px 32px; border-radius: 8px;">
          ${OTP}
        </span>
      </div>
      <p style="font-size: 14px; color: #666;">
        This OTP is valid for 10 minutes. If you didn’t request this, you can safely ignore this email.
      </p>
      <hr style="margin: 32px 0; border: none; border-top: 1px solid #FCD17D;" />
      <p style="font-size: 12px; color: #999; text-align: center;">
        &copy; ${new Date().getFullYear()} Qobotic Software Solutions. All rights reserved.
      </p>
    </div>
  `,
  });

  // Save OTP in memory
  const index = otpStore.findIndex((item) => item.email === email);
  if (index > -1) otpStore[index] = { email, otp: String(OTP) };
  else otpStore.push({ email, otp: String(OTP) });
  return true;
};

async function validateOtp({
  reviewDataWithOtp,
}: {
  reviewDataWithOtp: reviewDataWithOtpType;
}) {
  const { companyUrl, email, otp } = reviewDataWithOtp;
  if (!companyUrl) {
    return {
      success: false,
      message: "Invalid company",
    };
  }
  if (!email) {
    return {
      success: false,
      message: "Please enter email",
    };
  }
  if (!otp) {
    return {
      success: false,
      message: "Please enter otp",
    };
  }
  const match = otpStore.find(
    (entry) => entry.email === email && entry.otp === otp
  );
  if (!match) {
    return { success: false, message: "Invalid or expired OTP" };
  }

  await sendDataToAdmin(reviewDataWithOtp);

  // Clean up OTP
  const index = otpStore.findIndex((entry) => entry.email === email);
  if (index > -1) otpStore.splice(index, 1);

  return { success: true, message: "Review submitted successfully" };
}

export { createReview, validateOtp };
