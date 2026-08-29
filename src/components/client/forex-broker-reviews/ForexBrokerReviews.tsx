"use client";

export default function ForexBrokerDate() {
  const currentDate = new Date().getFullYear();

  return (
    <h1 className="text-3xl font-semibold">
      Best Regulated Forex Brokers {currentDate}
    </h1>
  );
}
