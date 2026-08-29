import { getPaginatedBrokers } from "@/src/actions/getPaginatedBrokers";
import AvoidBrokersKeyPoints from "@/src/components/brokers-to-avoid/AvoidBrokerFeatures/AvoidBrokerKeyPoints";
import AvoidBrokerList from "@/src/components/brokers-to-avoid/avoidBrokerList/AvoidBrokerList";
import AvoidBrokerReviews from "@/src/components/brokers-to-avoid/AvoidBrokerReviews/AvoidBrokerReviews";
import { CompanyDetails } from "@/src/types/company";

export default async function brokersToAvoid() {
  const page = 1;
  const perPage = 4;
  const { payload, total }: { payload: CompanyDetails[]; total: number } =
    await getPaginatedBrokers(page, perPage);

  return (
    <>
      <div className="min-h-screen pb-10 ">
        <div className="grid md:grid-cols-12">
          <div className="col-span-1"></div>
          <div className="col-span-10">
            <AvoidBrokerReviews />
            <AvoidBrokerList
              initialData={payload}
              total={total}
              perPage={perPage}
            />
            <AvoidBrokersKeyPoints />
          </div>
          <div className="col-span-1"></div>
        </div>
      </div>
    </>
  );
}
