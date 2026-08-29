import { getAllCompanyDetails } from "@/src/actions/getAllCompanyDetails";
import NewBrokersCard from "./newBrokersCard/NewBrokersCard";

export default async function NewBrokers() {
  const { success, payload, message } = await getAllCompanyDetails();

  if (!success) {
    return (
      <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Company
        </h2>
        <p className="text-red-500 text-center">
          {message || "Failed to fetch Company details"}
        </p>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 md:px-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">
        New Added Brokers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {payload?.map((company) => (
          <NewBrokersCard key={company.id} comapnyDetails={company} />
        ))}
      </div>
    </section>
  );
}
