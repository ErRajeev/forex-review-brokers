import { getCompanyDetails } from "@/src/actions/getCompanyDetails";
import NotFound from "@/src/app/not-found";
import AllCustomerReviewsPage from "@/src/components/company-profile/allCustomerReviewsPage/AllCustomerReviewsPage";
import ComapnyBanner from "@/src/components/company-profile/comapnyBanner/ComapnyBanner";
import CompanyStarsCard from "@/src/components/company-profile/companyStarsCard/CompanyStarsCard";
import CompanySummary from "@/src/components/company-profile/companySummary/CompanySummary";
import CustomerReviews from "@/src/components/company-profile/customerReviews/CustomerReviews";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CompanyProfile({ params }: Props) {
  const { success, payload } = await getCompanyDetails((await params).id);

  if (!success || !payload) {
    return <NotFound />;
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-6 pt-5 px-7 md:px:0">
        <div className="hidden md:block md:col-span-1"></div>
        <div className="col-span-1 md:col-span-4 lg:col-span-5 xl:col-span-4 grid grid-cols-1 xl:grid-cols-6 gap-4">
          <div className="col-span-1 md:col-span-4 space-y-6" id="main-content">
            {/* Responsive Layout for lg and up */}
            <div className="hidden lg:grid lg:grid-cols-3 lg:gap-4">
              <div className="lg:col-span-2">
                <ComapnyBanner companyData={payload} />
              </div>
              <div className="hidden lg:block xl:hidden">
                <CompanyStarsCard companyUrl={(await params).id} />
              </div>
            </div>

            {/* For smaller screens */}
            <div className="lg:hidden sm:block md:block">
              <ComapnyBanner companyData={payload} />
              <CompanyStarsCard companyUrl={(await params).id} />
            </div>

            <CustomerReviews companyUrl={(await params).id} />
            <CompanySummary data={payload} />
          </div>

          <div className="hidden sm:hidden md:hidden lg:hidden xl:block col-span-1 xl:col-span-2 md:mx-2">
            <div className="sticky top-20">
              <CompanyStarsCard companyUrl={(await params).id} />
            </div>
          </div>
        </div>
        <div className="hidden md:hidden xl:block xl:col-span-1"></div>
      </div>
      <AllCustomerReviewsPage companyId={(await params).id} />
    </>
  );
}
