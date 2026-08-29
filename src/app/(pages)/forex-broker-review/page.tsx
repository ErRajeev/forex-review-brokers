import { getPaginatedBrokers } from "@/src/actions/getPaginatedBrokers";
import AboutBrokerReviews from "@/src/components/forex-broker-reviews/AboutBrokerReviews/AboutBrokerReviews";
import BrokersKeyFeatures from "@/src/components/forex-broker-reviews/brokersKeyFeatures/BrokersKeyFeatures";
import ForexBrokerBanner from "@/src/components/forex-broker-reviews/forexBrokerBanner/ForexBrokerBanner";
import ForexBrokerList from "@/src/components/forex-broker-reviews/forexBrokerList/ForexBrokerList";
import WhatIsForexBroker from "@/src/components/forex-broker-reviews/whatIsForexBroker/WhatIsForexBroker";
import { CompanyDetails } from "@/src/types/company";

export default async function ForexBrokerReview() {
  const page = 1;
  const perPage = 4;

  const { payload, total }: { payload: CompanyDetails[]; total: number } =
    await getPaginatedBrokers(page, perPage);

  return (
    <>
      <div className="min-h-screen pb-10 ">
        <ForexBrokerBanner />
        <div className="grid md:grid-cols-12">
          <div className="col-span-1"></div>
          <div className="col-span-10 px-5 md:px-0">
            <ForexBrokerList
              initialData={payload}
              total={total}
              perPage={perPage}
            />
            <AboutBrokerReviews />
            <BrokersKeyFeatures />
            <WhatIsForexBroker />
          </div>
          <div className="col-span-1"></div>
        </div>
      </div>
    </>
  );
}
