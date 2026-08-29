"use client";

import { contactUsAction } from "@/src/actions/contactUs/contactUsAction";
import Button from "@/src/components/ui/button/Button";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as yup from "yup";

// Add grecaptcha to the Window type
declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string }
      ) => Promise<string>;
    };
  }
}

export const contactSchema = yup.object({
  name: yup.string().min(3, "Enter a Valid Name").required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: yup
    .number()
    .min(10, "Enter a Valid Phone Number")
    .required("Phone is required"),
  message: yup.string().required("Message is required"),
});

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema: contactSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      if (!window.grecaptcha) {
        toast.error("Captcha not ready. Please wait.");
        return;
      }

      window.grecaptcha.ready(async () => {
        try {
          const token = await window.grecaptcha.execute(
            process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!,
            { action: "submit" }
          );

          const payload = { ...values, token };
          const { success, message } = await contactUsAction(payload);
          if (success) {
            toast.success(message);
            setIsLoading(false);
            return;
          } else toast.error(message);
        } catch (error) {
          console.error("reCAPTCHA or form error:", error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setTimeout(() => {
            setIsLoading(false);
            formik.resetForm();
          }, 3000);
        }
      });
    },
  });

  return (
    <form className="space-y-4" onSubmit={formik.handleSubmit}>
      <label htmlFor="name">Name*</label>
      <input
        type="text"
        id="name"
        {...formik.getFieldProps("name")}
        placeholder="Ex. Rajeev Ranjan"
        className="w-full border border-gray-300 p-2 rounded"
      />
      {formik.touched.name && formik.errors.name && (
        <p className="text-red-500 text-sm p-0 m-0">{formik.errors.name}</p>
      )}

      <label htmlFor="email">Email*</label>
      <input
        className="w-full border border-gray-300 p-2 rounded"
        type="email"
        placeholder="er.rajeev.dev@gmail.com"
        id="email"
        {...formik.getFieldProps("email")}
      />
      {formik.touched.email && formik.errors.email && (
        <p className="text-red-500 text-sm p-0 m-0">{formik.errors.email}</p>
      )}

      <label htmlFor="phone">Phone Number*</label>
      <input
        className="w-full border border-gray-300 p-2 rounded"
        type="number"
        placeholder="9999999999"
        id="phone"
        {...formik.getFieldProps("phone")}
      />
      {formik.touched.phone && formik.errors.phone && (
        <p className="text-red-500 text-sm p-0 m-0">{formik.errors.phone}</p>
      )}

      <label htmlFor="messgae">Message*</label>
      <textarea
        className="w-full border border-gray-300 p-2 rounded text-sm"
        placeholder="Write your thoughts here..."
        id="messgae"
        {...formik.getFieldProps("message")}
        rows={5}
      />

      {formik.touched.message && formik.errors.message && (
        <p className="text-red-500 text-sm p-0 m-0">{formik.errors.message}</p>
      )}

      <Button
        className="w-full mt-2"
        variant={isLoading ? "disabled" : "primary"}
        disabled={isLoading}
      >
        Submit
      </Button>
    </form>
  );
}
