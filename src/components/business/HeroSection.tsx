import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-50 via-white to-blue-50">
      <div className="grid md:grid-cols-2 gap-16 p-10 max-w-7xl w-full items-center">
        <div className="hidden sm:flex justify-center">
          <Image
            src="/image/bussinesspageimage.png"
            alt="Business Hero"
            width={800}
            height={800}
            className="rounded-3xl shadow-2xl object-cover animate-fadeIn"
          />
        </div>

        <div className="flex flex-col justify-center text-center md:text-left space-y-8 animate-slideInUp">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight lg:pt-10">
            The world&apos;s largest independent platform for customer feedback
          </h1>
          <p className="text-lg md:text-2xl text-gray-600">
            Attract and keep customers with Trustpilot&apos;s review platform
            and powerful analytics tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
            <Link
              href="/business/signup"
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-full px-8 py-4 transition-transform transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
            <Link
              href="/business/login"
              className=" hover:bg-green-500 text-white font-bold rounded-full px-8 py-4 transition-transform transform hover:scale-105 shadow-lg"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
