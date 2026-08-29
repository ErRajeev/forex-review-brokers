"use client";

import {
  faBars,
  faHandshakeSimpleSlash,
  faHouseChimney,
  faPhoneVolume,
  faTimes,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Session } from "next-auth";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../ui/button/Button";

const menuItems = [
  { href: "/", label: "Home", icon: faHouseChimney },
  {
    href: "/forex-broker-review",
    label: "Forex Broker Review",
    icon: faUserTie,
  },
  {
    href: "/brokers-to-avoid",
    label: "Brokers To Avoid",
    icon: faHandshakeSimpleSlash,
  },
  { href: "/contact-us", label: "Contact Us", icon: faPhoneVolume },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const { data }: { data: Session | null } = useSession();

  const actionButton = data?.user ? (
    <Link href="/account">
      <Button name="Accounts" className="px-6" />
    </Link>
  ) : (
    <Link href="/business">
      <Button name="For Business" className="px-6" />
    </Link>
  );

  return (
    <nav className="bg-[#f8f8f8] sticky top-0 left-0 w-full z-50 shadow-md px-5 sm:px-2 lg:px-2 xl:px-10 2xl:px-30 py-3">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex space-x-2">
          <div className="relative w-50 items-center">
            <Image
              src="/image/logo/qoboticLogo.png"
              alt="Qobotic Logo"
              className="object-contain"
              priority
              quality={100}
              height={200}
              width={200}
            />
          </div>
        </Link>

        {/* Center: Search Bar */}
        <div className="hidden lg:flex lg:w-[200px] xl:w-[300px] 2xl:w-[400px] mx-6">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800 placeholder-gray-800 focus:outline-[var(--color-primary)]"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center  lg:space-x-3 xl:space-x-6 2xl:space-x-6 text-gray-800 font-medium">
          {menuItems.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-md">
              {label}
            </Link>
          ))}
          {actionButton}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            <FontAwesomeIcon
              icon={isOpen ? faTimes : faBars}
              size="lg"
              className="text-gray-700 cursor-pointer"
            />
          </button>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-opacity-30 z-40 transition-opacity duration-500 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-15 right-0 h-full w-3/4 bg-[#f8f8f8] shadow-lg z-50 p-8 flex flex-col space-y-6
    transform transition-transform duration-500 ease-in-out delay-150 ${
      isOpen ? "translate-x-0" : "translate-x-full"
    }`}
      >
        {actionButton}
        <hr className="border-blue-900" />
        {menuItems.map(({ href, label, icon }) => (
          <div
            className="flex items-center gap-3 text-[var(--color-primary)]"
            key={href}
          >
            <FontAwesomeIcon icon={icon} />
            <Link
              href={href}
              className="text-xl font-semibold hover:underline "
              onClick={toggleMenu}
            >
              {label}
            </Link>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
