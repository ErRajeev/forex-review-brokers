"use client";
import { CompanyDetails } from "@/src/types/company";
import Image from "next/image";
import Link from "next/link";

export default function AvoidBrokerListCard({
  logo,
  name,
  companyInfo: { isLicenses },
  companyUrl,
}: CompanyDetails) {
  return (
    <>
      <div className="grid grid-cols-12 gap-0 md:gap-1">
        <div className="flex flex-col col-span-2 p-1 justify-center items-center rounded-s-xl">
          <Image
            src={logo}
            alt={`${name} Logo`}
            width={50}
            height={50}
            className="rounded-2xl"
          />
          <h1 className="text-xs mt-2 2xl:text-sm  text-slate-800">{name}</h1>
        </div>
        <div className="flex justify-center items-center col-span-8 md:text-base text-xs">
          {isLicenses === false && (
            <p>
              {["Unregulated", "No government license"].map((item) => (
                <span className="text-slate-900 text-center block" key={item}>
                  {item}
                </span>
              ))}
            </p>
          )}
        </div>
        <div className=" flex flex-col col-span-2 justify-center items-center rounded-e-xl">
          <Link
            href={`/company-profile/${companyUrl}`}
            className="bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)]  px-2 py-1 md:px-4 md:py-2 rounded-md text-sm md:text-base font-medium  cursor-pointer"
          >
            Reviews
          </Link>
        </div>
      </div>
      <hr />
    </>
  );
}
