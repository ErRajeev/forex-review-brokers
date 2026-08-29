import avtar from "@/public/image/avtar/avtar.png";
import { getCustomerReviews } from "@/src/actions/company/getCustomerReviews";
import CustomerReviewButton from "@/src/components/client/company-profile/customerReviews/customerReviewButton/CustomerReviewButton";
import StarPrint from "@/src/components/functionalComponent/StarPrint";
import Image from "next/image";

export default async function CustomerReviews({
  companyUrl,
}: {
  companyUrl: string;
}) {
  const { success, payload } = await getCustomerReviews(companyUrl);

  if (!success || !payload) {
    return (
      <>
        <h1 className="text-2xl font-bold my-6 text-center md:text-left text-red-800">
          Opps! No Review Found!
        </h1>
      </>
    );
  }
  return (
    <div className="mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center md:text-left">
        See what reviewers are saying
      </h1>
      <div className="flex flex-col gap-6">
        {payload.map((review) => (
          <div
            key={review.reviewId}
            className="bg-white rounded-xl shadow-sm p-4 flex flex-col justify-between"
          >
            <div className="flex items-center space-x-4 mb-4">
              {review.author && (
                <Image
                  src={review.author?.authorImage || avtar}
                  alt={review.author?.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
              )}
              <div>
                <h2 className="text-lg font-semibold">{review.author?.name}</h2>
                <p className="text-sm text-gray-500">
                  {review.dates?.publishedDate}
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-2">
              <StarPrint rating={review.rating} />
            </div>

            <div className="text-gray-700 text-md mb-4">
              {review.reviewBody}
            </div>

            <div className="text-md text-gray-400 mt-auto">
              Experience: {review.dates?.experiencedDate}
            </div>
          </div>
        ))}
      </div>
      <div className="ml-0 sm:ml-0">
        <CustomerReviewButton />
      </div>
    </div>
  );
}
