"use client";

import { createReview } from "@/src/actions/evaluate/createReview";
import Button from "@/src/components/ui/button/Button";
import { useFormik } from "formik";
import { useState } from "react";
import { toast } from "react-hot-toast";
import * as yup from "yup";
import CreateReviewOtp from "./CreateReviewOtp";

type props = {
  companyUrl: string;
};

export const CreateReviewSchema = yup.object({
  rating: yup.number().min(1).max(5).positive("Rating is required"),
  review: yup.string().required("Review is required"),
  title: yup.string().required("Title is required"),
  dateOfExperience: yup.date().required("Date of experience is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  name: yup.string().required("Name is required"),
});

export default function CreateReview({ companyUrl }: props) {
  const [isOtpSent, setIsOtpSent] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const formik = useFormik({
    initialValues: {
      rating: 0,
      review: "",
      title: "",
      name: "",
      email: "",
      dateOfExperience: "",
    },
    validationSchema: CreateReviewSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const promise = createReview({
        reviewData: { ...values, companyUrl },
      });

      toast.promise(
        promise,
        {
          loading: "Generating OTP...",
          success: (response) => {
            if (response?.success) {
              setIsOtpSent(true);
              return response?.message || "OTP sent!";
            } else {
              throw new Error(response?.message || "Failed to submit review.");
            }
          },
          error: (err) =>
            err.message || "An error occurred while submitting your review.",
        },
        {
          loading: {
            duration: Infinity,
          },
          success: {
            duration: 3000,
          },
          error: {
            duration: 3000,
          },
        }
      );

      try {
        await promise;
      } catch (error) {
        console.error("Review submission error:", error);
      } finally {
        setTimeout(() => setIsLoading(false), 4000);
      }
    },
  });

  return (
    <>
      {!isOtpSent ? (
        <form
          onSubmit={formik.handleSubmit}
          className="bg-white border border-gray-300 rounded-lg p-6 shadow-md space-y-3 max-w-lg mx-auto"
        >
          <div>
            <h3 className="text-lg font-semibold">
              Rate your recent experience*
            </h3>
            <div className="flex space-x-2 mt-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => formik.setFieldValue("rating", value)}
                  className={`w-8 h-8 rounded-none flex items-center justify-center cursor-pointer text-white font-bold ${
                    formik.values.rating >= value
                      ? "bg-green-400"
                      : "bg-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            {formik.touched.rating && formik.errors.rating && (
              <p className="text-red-400 text-sm">{formik.errors.rating}</p>
            )}
          </div>
          <div>
            <label htmlFor="review" className="text-md font-semibold">
              Tell us more about your experience*
            </label>
            <p className="text-sm text-gray-600 mb-2">
              What made your experience great? Be honest, helpful, and
              constructive!
            </p>
            <textarea
              id="review"
              rows={4}
              {...formik.getFieldProps("review")}
              className="w-full border border-gray-300 p-2 mt-2 rounded-md"
              placeholder="Write your review here..."
            />
            {formik.touched.review && formik.errors.review && (
              <p className="text-red-400 text-sm">{formik.errors.review}</p>
            )}
          </div>
          <div>
            <label htmlFor="title" className="text-md font-semibold">
              Give your review a title*
            </label>
            <input
              id="title"
              type="text"
              {...formik.getFieldProps("title")}
              className="w-full border border-gray-300 p-2 rounded-md mt-1 placeholder:text-slate-400"
              placeholder="What's important for people to know?"
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-red-400 text-sm">{formik.errors.title}</p>
            )}
          </div>
          <div>
            <label htmlFor="dateOfExperience" className="text-md font-semibold">
              Date of experience*
            </label>
            <input
              id="dateOfExperience"
              type="date"
              {...formik.getFieldProps("dateOfExperience")}
              className="w-full border border-gray-300 p-2 rounded-md mt-1"
            />
            {formik.touched.dateOfExperience &&
              formik.errors.dateOfExperience && (
                <p className="text-red-400 text-sm">
                  {formik.errors.dateOfExperience}
                </p>
              )}
          </div>
          <div>
            <label htmlFor="name" className="text-md font-semibold">
              Full Name*
            </label>
            <input
              id="name"
              type="text"
              placeholder="Ex. Rajeev Ranjan"
              {...formik.getFieldProps("name")}
              className="w-full border border-gray-300 p-2 rounded-md placeholder:text-slate-400"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-400 text-sm">{formik.errors.name}</p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="text-md font-semibold">
              Your Email*
            </label>
            <input
              id="email"
              type="text"
              placeholder="Ex. er.rajeev.dev@gmail.com"
              {...formik.getFieldProps("email")}
              className="w-full border border-gray-300 p-2 rounded-md mt-1 placeholder:text-slate-400"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-sm">{formik.errors.email}</p>
            )}
          </div>
          <div>
            <Button
              className="w-full mt-2"
              variant={isLoading ? "disabled" : "primary"}
              disabled={isLoading}
            >
              Get Otp to Submit Review
            </Button>
          </div>
        </form>
      ) : (
        <>
          <CreateReviewOtp formData={{ ...formik.values, companyUrl }} />
        </>
      )}
    </>
  );
}
