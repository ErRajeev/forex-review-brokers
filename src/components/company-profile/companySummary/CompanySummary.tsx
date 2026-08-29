import { CompanyDetails } from "@/src/types/company";
import {
  faEnvelope,
  faGlobe,
  faMapMarkerAlt,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const CompanySummary = ({
  data: {
    companyUrl,
    companyInfo: { description, address, phoneNo, email },
  },
}: {
  data: CompanyDetails;
}) => {
  return (
    <>
      <div className="grid sm:grid-cols-12 my-15">
        <h1 className="sm:col-span-3 text-2xl font-bold sm:text-center md:text-left">
          Company Details
        </h1>
        <div className="flex flex-col sm:col-span-9 mt-1 space-y-3">
          <h1 className="font-semibold text-xl">Written by the company</h1>
          <p className="text-base">{description}</p>
        </div>
      </div>
      <div className="grid sm:grid-cols-12 mb-10">
        <h1 className="sm:col-span-3 text-2xl font-bold sm:text-center md:text-left">
          Company Infomation
        </h1>
        <div className="sm:col-span-9 space-y-4">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="sm:pr-4" />
            <span>{address}</span>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faPhone} className="sm:pr-4" />
            <span>{phoneNo}</span>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faEnvelope} className="sm:pr-4" />
            <span>{email}</span>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faGlobe} className="sm:pr-4" />
            <span>{companyUrl}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CompanySummary;
