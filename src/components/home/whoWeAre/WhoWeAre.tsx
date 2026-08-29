import React from "react";
import WhyTrustUs from "./WhyTrustUs";

const WhoWeAre = () => {
  return (
    <main className="bg-gray-100">
      {/* About Header Section */}
      <section className="bg-white py-20 px-4 md:px-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          Your Trusted Source for Broker Reviews
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          We help traders navigate the financial world by providing verified,
          transparent, and community-backed reviews of forex brokers. Whether
          you&apos;re new to trading or a seasoned pro, our insights ensure you
          make informed decisions.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-8 mt-10 text-left">
          <div className="bg-blue-100 p-6 rounded-xl shadow-md max-w-sm">
            <h3 className="text-xl font-bold text-blue-800 mb-2">
              100+ Brokers Listed
            </h3>
            <p className="text-gray-700">
              Comprehensive coverage of top and emerging brokers worldwide.
            </p>
          </div>
          <div className="bg-green-100 p-6 rounded-xl shadow-md max-w-sm">
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Verified Reviews
            </h3>
            <p className="text-gray-700">
              All reviews are screened for authenticity to help maintain trust
              and transparency.
            </p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-xl shadow-md max-w-sm">
            <h3 className="text-xl font-bold text-yellow-800 mb-2">
              Secure & Anonymous
            </h3>
            <p className="text-gray-700">
              Users can safely share experiences without revealing personal
              information.
            </p>
          </div>
        </div>
      </section>
      <WhyTrustUs />
    </main>
  );
};

export default WhoWeAre;
