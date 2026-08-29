import Button from "@/src/components/ui/button/Button";
import { CompanyDetails } from "@/src/types/company";
import {
  faArrowUpRightFromSquare,
  faCheckCircle,
  faPencil,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import StarPrint from "@/src/components/functionalComponent/StarPrint";

const ComapnyBanner = ({
  companyData: { claimed, logo, name, averageReview, companyUrl },
}: {
  companyData: CompanyDetails;
}) => {
  return (
    <div className="grid gap-4 m-2 sm:min-[2px]: sm:grid-cols-6">
      <div className="relative  min-h-[auto] sm:col-span-1 flex justify-start items-start">
        <div className={`rounded-full`}>
          <Image
            src={logo}
            alt={`${name} Logo`}
            width={100}
            height={100}
            className="rounded-s object-cover"
          />
        </div>
        <Link
          href={`https://${companyUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-0 right-0 sm:hidden"
        >
          <Button variant="iconWithText" className="!px-2 !py-1 text-sm">
            <span>Visit</span>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </Button>
        </Link>
      </div>
      <div className="min-h-[auto] sm:col-span-5">
        <div className="flex items-center gap-2 mb-2">
          {claimed ? (
            <span className="text-green-600 font-medium text-sm border border-green-500 px-2 py-1 rounded-full flex items-center gap-1">
              <FontAwesomeIcon icon={faCheckCircle} /> Claimed profile
            </span>
          ) : (
            <span className="text-gray-500 font-medium text-sm border border-gray-400 px-2 py-1 rounded-full">
              Unclaimed
            </span>
          )}
        </div>
        <h2 className="text-4xl font-bold text-slate-900">{name}</h2>
        <div className="flex flex-row items-center gap-5 mt-2 mb-5">
          <StarPrint rating={averageReview ?? 0} />
          <p className="text-md font-semibold text-slate-800">
            {averageReview?.toFixed(1) ?? "0.0"}
          </p>
        </div>
        <div className="flex flex-row md:gap-4 pt-2 md:pt-4 justify-start">
          <Link
            href={`/evaluate/${companyUrl}`}
            rel="noopener noreferrer"
            className="w-full md:w-auto"
          >
            <Button
              variant="iconWithText"
              className="md:w-full flex justify-center"
            >
              <FontAwesomeIcon icon={faPencil} />
              <span>Write Review</span>
            </Button>
          </Link>
          <Link
            href={`https://${companyUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block"
          >
            <Button className="" variant="iconWithText">
              <span>Visit Website</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComapnyBanner;
