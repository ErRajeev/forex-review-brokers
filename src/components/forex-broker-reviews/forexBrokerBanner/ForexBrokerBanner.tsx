"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export function HomeSearchBox() {
  const [inputValue, setInputValue] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSeacrh = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("query") as string;
    if (query) {
      window.location.href = `/search?query=${query}`;
    }
  };

  return (
    <form
      onSubmit={handleSeacrh}
      className="flex w-full max-w-2xl rounded-full bg-white shadow-md ring-1 ring-gray-200 transition focus-within:ring-primary-500"
    >
      <input
        name="query"
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Search company or category..."
        className="flex-1 rounded-s-full bg-transparent px-6 py-3 text-gray-800 placeholder-gray-400 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-e-full bg-black px-6 py-3 text-white transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
      >
        <Search className="h-5 w-5" strokeWidth={2.2} />
      </button>
    </form>
  );
}

export default function ForexBrokerBanner() {
  return (
    <section className="relative isolate flex flex-col items-center gap-6 px-4 py-30 text-center bg-[#fffff6] overflow-hidden">
      <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
        Find a company you can trust
      </h1>
      <p className="text-xl font-extrabold text-gray-900">
        Real reviews by real people.
      </p>

      <HomeSearchBox />
    </section>
  );
}
