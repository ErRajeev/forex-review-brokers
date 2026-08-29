import { getCompanyDetails } from "@/src/actions/getCompanyDetails";
import NotFound from "@/src/app/not-found";
import Image from "next/image";

type Props = {
  companyUrl: string;
};
export default async function CompanyNameNavbar({ companyUrl }: Props) {
  const { success, payload } = await getCompanyDetails(companyUrl);

  if (!success || !payload) return <NotFound />;

  return (
    <>
      <div className="w-full bg-gray-100 py-5 px-4 sm:px-8 flex justify-center items-center border-b border-gray-300">
        <div className="flex items-center space-x-4">
          <Image
            src={payload.logo}
            alt={payload.name}
            width={50}
            height={50}
            className="max-w-full h-auto"
          />
          <div className="text-left">
            <h2 className="text-lg font-semibold text-gray-800">
              {payload.name}
            </h2>
            <p className="text-sm text-gray-500">{payload.companyUrl}</p>
          </div>
        </div>
      </div>
    </>
  );
}
