"use client";
import { IBusinessFormData } from "@/src/types/auth";
import { useFormik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import Button from "../../ui/button/Button";

import { useRef } from "react";
import toast from "react-hot-toast";

export const SignupSchema = Yup.object({
  websiteUrl: Yup.string().url("Invalid URL").required("Required"),
});

export default function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(false);
  const formik = useFormik<IBusinessFormData>({
    initialValues: {
      websiteUrl: "",
      companyName: "",
      firstName: "",
      lastName: "",
      jobTitle: "",
      workEmail: "",
      password: "",
      phoneNumber: "",
      numberOfEmployees: "",
      annualRevenue: "",
    },
    validationSchema: SignupSchema,
    onSubmit: async () => {
      try {
        setLoading(true);
        setOtp(true);
        toast.success("Otp Sended");
        // if (response.success) {
        setLoading(false);
        // }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <>
      {!otp ? (
        <form className="space-y-4" onSubmit={formik.handleSubmit}>
          <input
            type="text"
            id="websiteUrl"
            placeholder="Website URL"
            {...formik.getFieldProps("websiteUrl")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.websiteUrl && formik.errors.websiteUrl && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.websiteUrl}
            </p>
          )}
          <input
            type="text"
            id="companyName"
            placeholder="Company Name"
            {...formik.getFieldProps("companyName")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.companyName && formik.errors.companyName && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.companyName}
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              id="firstName"
              placeholder="First Name"
              {...formik.getFieldProps("firstName")}
              className="w-full border border-gray-300 p-2 rounded"
            />

            <input
              type="text"
              id="lastName"
              placeholder="Last Name"
              {...formik.getFieldProps("lastName")}
              className="w-full border border-gray-300 p-2 rounded"
            />
          </div>{" "}
          {formik.touched.firstName && formik.errors.firstName && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.firstName}
            </p>
          )}
          {formik.touched.lastName && formik.errors.lastName && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.lastName}
            </p>
          )}
          <input
            type="text"
            id="jobTitle"
            placeholder="Job Title"
            {...formik.getFieldProps("jobTitle")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.jobTitle && formik.errors.jobTitle && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.jobTitle}
            </p>
          )}
          <input
            type="email"
            id="workEmail"
            placeholder="Work Email"
            {...formik.getFieldProps("workEmail")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.workEmail && formik.errors.workEmail && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.workEmail}
            </p>
          )}
          <input
            type="password"
            id="password"
            placeholder="Password"
            {...formik.getFieldProps("password")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.password}
            </p>
          )}
          <input
            type="tel"
            id="phoneNumber"
            placeholder="Phone Number"
            {...formik.getFieldProps("phoneNumber")}
            className="w-full border border-gray-300 p-2 rounded"
          />{" "}
          {formik.touched.phoneNumber && formik.errors.phoneNumber && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.phoneNumber}
            </p>
          )}
          <input
            type="text"
            id="numberOfEmployees"
            placeholder="Number of Employees"
            {...formik.getFieldProps("numberOfEmployees")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.numberOfEmployees &&
            formik.errors.numberOfEmployees && (
              <p className="text-red-500 text-sm p-0 m-0">
                {formik.errors.numberOfEmployees}
              </p>
            )}
          <input
            type="text"
            id="annualRevenue"
            placeholder="Annual Revenue"
            {...formik.getFieldProps("annualRevenue")}
            className="w-full border border-gray-300 p-2 rounded"
          />
          {formik.touched.annualRevenue && formik.errors.annualRevenue && (
            <p className="text-red-500 text-sm p-0 m-0">
              {formik.errors.annualRevenue}
            </p>
          )}
          <Button
            variant={loading ? "disabled" : "primary"}
            name={loading ? "Loading..." : "Submit"}
            className="w-full"
            disabled={loading}
          />
        </form>
      ) : (
        <OtpSection />
      )}
    </>
  );
}

export const OtpSection = () => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (/^\d$/.test(value)) {
      if (index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    } else {
      e.target.value = "";
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !e.currentTarget.value) {
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <>
      <p className="text-xl font-semibold text-center mb-6">
        Please Do not Refresh The Page
      </p>
      <p className="text-xl font-semibold text-center mb-6">Enter OTP</p>
      <div className="flex justify-between mb-6">
        {[...Array(6)].map((_, index) => (
          <input
            key={`otp-input-${index}`}
            type="text"
            maxLength={1}
            ref={(el) => {
              if (el) inputRefs.current[index] = el;
            }}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-12 h-12 border border-gray-300 rounded-lg text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ))}
      </div>
      <Button variant="primary" name={"Submit"} className="w-full mt-5" />
      <div className="text-center mt-4">
        <button className="text-sm text-blue-500 hover:underline">
          Resend OTP
        </button>
      </div>
    </>
  );
};
