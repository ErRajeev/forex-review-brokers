import FooterYear from "@/src/components/client/footer/FooterYear";
import { AboutIcon, Bussiness, SocialMedia } from "@/src/data/footerdata";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full  bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white py-16 px-6 md:px-10 lg:px-60 rounded-t-3xl shadow-inner backdrop-blur-md">
      {/* Brand Section */}

      <Link href="/">
        <Image
          src="/image/logo/qoboticLogo.png"
          alt="Logo"
          width={200}
          height={200}
          className="rounded-xl shadow-lg mb-10"
        />
      </Link>

      {/* Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-20 mb-16">
        {/* About */}
        <div>
          <h2 className="text-2xl font-semibold mb-5 tracking-wide">About</h2>
          <ul className="space-y-4 text-gray-300 text-sm">
            {AboutIcon.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 hover:text-white transition-all duration-200"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-[var(--color-secondary)]"
                />
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Business */}
        <div>
          <h2 className="text-2xl font-semibold mb-5 tracking-wide">
            Business
          </h2>
          <ul className="space-y-4 text-gray-300 text-sm">
            {Bussiness.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 hover:text-white transition-all duration-200"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-[var(--color-secondary)]"
                />
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-2xl font-semibold  mb-5 tracking-wide">
            Follow Us
          </h2>
          <ul className="space-y-4 text-gray-300 text-sm">
            {SocialMedia.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 hover:text-white transition-all duration-200"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-[var(--color-secondary)]"
                />
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal Links */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-400 mb-12">
        {[
          "Legal",
          "Privacy Policy",
          "Terms & Conditions",
          "Guidelines",
          "Modern Slavery",
        ].map((text, idx) => (
          <span
            key={idx}
            className="cursor-pointer hover:text-white transition-colors duration-200"
          >
            {text}
          </span>
        ))}
      </div>

      {/* Footer Year */}
      <div className="text-center text-gray-500 border-t border-gray-700 pt-6 text-sm">
        <FooterYear />
      </div>
    </footer>
  );
}
