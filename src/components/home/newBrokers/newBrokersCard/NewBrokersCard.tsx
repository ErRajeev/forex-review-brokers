import StarPrint from "@/src/components/functionalComponent/StarPrint";
import { CompanyDataType } from "@/src/types/company";
import Image from "next/image";
import Link from "next/link";

export default function NewBrokersCard({
  comapnyDetails,
}: {
  comapnyDetails: CompanyDataType;
}) {
  return (
    <>
      <Link
        href={`/company-profile/${comapnyDetails.companyUrl}`}
        className="block bg-white p-5 md:p-1 lg:p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      >
        {/* Logo */}
        <div className="w-full h-16 relative mb-4 flex">
          <Image
            src={comapnyDetails.logo}
            alt={comapnyDetails.name}
            height={40}
            width={60}
            className="object-contain rounded-md"
          />
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">
          {comapnyDetails.name} {comapnyDetails.claimed && "✅"}
        </h3>

        <p className="text-sm text-gray-500 mb-4 truncate">
          {comapnyDetails.companyUrl}
        </p>

        {/* Rating Section */}
        <div className="flex items-center justify-between py-2 rounded-lg">
          <StarPrint rating={comapnyDetails.averageReview ?? 0} />
          <div className="text-sm text-gray-800">
            <span className="font-medium">{comapnyDetails.averageReview}</span>
            <span className="ml-1 text-gray-500">
              ({comapnyDetails.totalReview})
            </span>
          </div>
        </div>
      </Link>
    </>
  );
}
