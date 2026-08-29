"use client";

import Button from "@/src/components/ui/button/Button";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import * as yup from "yup";

export const LoginSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginForm() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,
    onSubmit: async () => {
      toast.error("Invalid email or password");
      router.push("/");
    },
  });

  return (
    <>
      <form className="space-y-4" onSubmit={formik.handleSubmit}>
        <label htmlFor="email">Email*</label>
        <input
          type="email"
          id="email"
          placeholder="er.rajeev.dev@gmail.com"
          {...formik.getFieldProps("email")}
          className="w-full border border-gray-300 p-2 rounded"
        />
        {formik.touched.email && formik.errors.email && (
          <p className="text-red-500 text-sm p-0 m-0">{formik.errors.email}</p>
        )}

        <label htmlFor="password">Password*</label>
        <input
          type="password"
          id="password"
          placeholder="********"
          {...formik.getFieldProps("password")}
          className="w-full border border-gray-300 p-2 rounded"
        />
        {formik.touched.password && formik.errors.password && (
          <p className="text-red-500 text-sm p-0 m-0">
            {formik.errors.password}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          name="Login"
          className="w-full"
        />
      </form>
    </>
  );
}
