import Image from "next/image";
import HomeSearchBox from "@/src/components/client/homeSearch/HomeSearchBox";

export default function HomeSearch() {
  return (
    <section className="relative isolate flex flex-col items-center gap-6 px-4 py-30 text-center overflow-hidden">
      <Image
        src="/image/Artboard23.png"
        alt="Background"
        fill
        priority
        className="object-cover object-center -z-10"
      />
      <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Find a company you can trust
      </h1>
      <p className="text-2xl font-bold text-gray-900">
        Real reviews by real people.
      </p>

      <HomeSearchBox />
    </section>
  );
}
