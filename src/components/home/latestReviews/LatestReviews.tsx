import { getLatestReviews } from "@/src/actions/getLatestReviews";
import { userReview } from "@/src/types/company";
import LatestReviewsCard from "./latestReviewsCard/LatestReviewsCard";

export default async function LatestReviews() {
  const { payload, success, message } = await getLatestReviews();

  if (!success) {
    return (
      <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Reviews
        </h2>
        <p className="text-red-500 text-center">
          {message || "Failed to fetch reviews"}
        </p>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-10">
        Recent reviews
      </h2>
      <div className="grid gap-6 lg:grid-cols-4 sm:grid-cols-3">
        {payload?.map((review: userReview) => (
          <LatestReviewsCard key={review.reviewId} review={review} />
        ))}
      </div>
    </section>
  );
}
