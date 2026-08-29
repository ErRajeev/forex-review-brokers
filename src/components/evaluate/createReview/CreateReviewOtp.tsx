"use client";

import { validateOtp } from "@/src/actions/evaluate/createReview";
import Button from "@/src/components/ui/button/Button";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export default function CreateReviewOtp({
  formData: {
    email,
    companyUrl,
    name,
    title,
    rating,
    review,
    dateOfExperience,
  },
}: {
  formData: {
    email: string;
    companyUrl: string;
    title: string;
    rating: number;
    review: string;
    name: string;
    dateOfExperience: string;
  };
}) {
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [otpInput, setOtpInput] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (/^\d$/.test(value)) {
      const newOtp = [...otpInput];
      newOtp[index] = value;
      setOtpInput(newOtp);
      if (index < 3) otpRefs.current[index + 1]?.focus();
    } else {
      e.target.value = "";
    }
  };

  const handleOtpSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoading(true);
    const otp = otpInput.join("");
    const promise = validateOtp({
      reviewDataWithOtp: {
        name,
        title,
        rating,
        review,
        dateOfExperience,
        otp,
        companyUrl,
        email,
      },
    });

    toast.promise(promise, {
      loading: "Validating Otp...",
      success: (response) => {
        if (response?.success) {
          setTimeout(() => router.push("/"), 2000);
          return response?.message || "Review submitted!";
        } else throw new Error(response?.message || "Invalid OTP");
      },
      error: (err) =>
        err.message || "An error occurred while submitting your review.",
    });

    try {
      await promise;
    } catch (error) {
      console.error("Review submission error:", error);
    } finally {
      setTimeout(() => setIsLoading(false), 4000);
    }
  };

  useEffect(() => {
    if (!email) router.push("/");
  }, [email, router]);

  return (
    <>
      <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-md space-y-6 max-w-lg mx-auto">
        <form onSubmit={handleOtpSubmit}>
          <h2 className="block text-2xl font-semibold text-center text-slate-900">
            Enter OTP*
          </h2>
          <div className="flex space-x-3 mt-8 mb-5 items-center justify-center">
            {[0, 1, 2, 3].map((index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                inputMode="numeric"
                ref={(el) => {
                  otpRefs.current[index] = el;
                }}
                onChange={(e) => handleOtpChange(e, index)}
                onKeyDown={(e) => handleOtpKeyDown(e, index)}
                className="w-12 h-12 rounded-md flex items-center justify-center text-center text-2xl text-slate-900 font-semibold bg-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]"
              />
            ))}
          </div>
          <p className="text-md text-slate-600 mb-5">
            Your feedback is valuable to us. We appreciate your time and effort
            in sharing your experience.
          </p>
          <Button
            variant={isLoading ? "disabled" : "primary"}
            disabled={isLoading}
            className="w-full"
          >
            Submit Review
          </Button>
        </form>
      </div>
    </>
  );
}
