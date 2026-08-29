import StarPrint from "@/src/components/functionalComponent/StarPrint";
import { CompanyDetails } from "@/src/types/company";
import Image from "next/image";
import Link from "next/link";

export default function ForexBrokerListCard({
  logo,
  name,
  minDeposit,
  maxLeverage,
  averageReview,
  companyInfo: { tradingPlatforms, regulation },
  companyUrl,
}: CompanyDetails) {
  return (
    <Link
      href={`/company-profile/${companyUrl}`}
      rel="noopener noreferrer"
      className="bg-white hover:shadow-xl transition-all duration-300 rounded-2xl p-4 shadow-md flex flex-col space-y-4"
    >
      <div className="flex text-centers space-x-4">
        <Image
          src={logo}
          alt={`${name} Logo`}
          width={64}
          height={64}
          className="rounded-xl object-cover shadow-sm"
        />
        <div className="gap-2 flex flex-col">
          <h1 className="text-lg font-bold text-slate-900">{name}</h1>
          <StarPrint rating={averageReview || 0} />
        </div>
      </div>

      <div className="text-slate-600 text-sm space-y-2 mt-2">
        <p>
          <span className="font-semibold text-slate-900">Min. Deposit:</span> $
          {minDeposit}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Max. Leverage:</span>{" "}
          {maxLeverage}
        </p>
        <p>
          <span className="font-semibold text-slate-900">
            Trading Platforms:{" "}
          </span>
          {tradingPlatforms?.join(", ")}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Regulation: </span>
          {regulation?.join(", ")}
        </p>
      </div>
    </Link>
  );
}
