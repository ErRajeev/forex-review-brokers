import AuthCompanyCard from "@/src/components/auth/AuthCompanyCard";
import SignupForm from "@/src/components/client/forms/SignupForm";
import Link from "next/link";

export default function BusinessSignupForm() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 via-white to-green-50 flex items-center justify-center p-6 md:p-12">
      <div className="grid md:grid-cols-2 gap-16 max-w-7xl w-full items-center">
        <AuthCompanyCard />
        <div className="flex items-center justify-center animate-fadeIn">
          <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-5 space-y-5">
            <h1 className="text-2xl md:text-4xl font-semibold text-gray-800 leading-tight ">
              Create a free account
            </h1>
            <hr className="border-gray-800 border-dashed" />
            <p className="text-gray-800 md:text-2xl font-semibold">
              Sign up with email
            </p>
            <SignupForm />
            <p>
              Already have an account?
              <Link
                href="/business/login"
                className="text-[var(--color-primary)] cursor-pointer md:ps-4 mt-4  text-lg font-bold block sm:inline"
              >
                Login now.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
