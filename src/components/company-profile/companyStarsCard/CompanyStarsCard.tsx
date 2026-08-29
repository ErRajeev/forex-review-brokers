import { getCompanyReviewStats } from "@/src/actions/company/getCompanyReviewStats";
import StarPrint from "@/src/components/functionalComponent/StarPrint";

// Define the shape of the breakdown keys
type StarKey = "oneStar" | "twoStar" | "threeStar" | "fourStar" | "fiveStar";

// Map numeric star to breakdown key
const stars: Record<1 | 2 | 3 | 4 | 5, StarKey> = {
  1: "oneStar",
  2: "twoStar",
  3: "threeStar",
  4: "fourStar",
  5: "fiveStar",
};

// Bar background colors
const bgColor: Record<1 | 2 | 3 | 4 | 5, string> = {
  5: "bg-green-800",
  4: "bg-green-700",
  3: "bg-yellow-600",
  2: "bg-yellow-500",
  1: "bg-red-400",
};

export default async function CompanyStarsCard({
  companyUrl,
}: {
  companyUrl: string;
}) {
  const { success, payload } = await getCompanyReviewStats(companyUrl);
  if (!success || !payload) return null;

  const { averageRating, totalReviews, reviewBreakdown } = payload;
  const avgNum = parseFloat(averageRating);

  const getPercentage = (count: number) =>
    totalReviews === 0 ? 0 : (count / totalReviews) * 100;

  return (
    <div className="grid grid-cols-12 gap-5 p-4 bg-white rounded-xl lg:shadow-2xl shadow-slate-400 border border-gray-200">
      <div className="flex items-center col-span-4">
        <div className="flex flex-col items-center justify-center gap-2 text-slate-900">
          <h1 className="text-6xl font-bold">{averageRating}</h1>
          <p className="text-sm font-extrabold">Excellent</p>
          <StarPrint rating={avgNum} />
          <p className="text-sm">{totalReviews} Reviews</p>
        </div>
      </div>

      <div className="col-span-8 p-2 ml-6">
        {([5, 4, 3, 2, 1] as const).map((star) => {
          const key = stars[star];
          const count = reviewBreakdown[key];
          const percent = getPercentage(count);

          return (
            <div key={star} className="flex items-center gap-2 pb-2">
              <span className="w-20 text-sm">{star}-star</span>
              <div className="w-full bg-gray-200 h-2 rounded">
                <div
                  className={`h-2 rounded ${bgColor[star]}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
