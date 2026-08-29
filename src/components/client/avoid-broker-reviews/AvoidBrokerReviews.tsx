"use client";

export default function AvoidBrokerDate() {
  const currentDate = new Date().getFullYear();

  return (
    <h1 className="text-3xl font-semibold">
      Scam Forex Brokers List {currentDate}
    </h1>
  );
}
