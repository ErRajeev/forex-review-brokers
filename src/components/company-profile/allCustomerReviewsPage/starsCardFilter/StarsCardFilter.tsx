import { userReview } from "@/src/types/company";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const StarsCardFilter = ({
  data,
  selectedStars,
  setSelectedStars,
}: {
  data: userReview[];
  selectedStars: number[];
  setSelectedStars: React.Dispatch<React.SetStateAction<number[]>>;
}) => {
  const starCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  data.forEach((review) => {
    const stars = review.rating;
    if (stars >= 1 && stars <= 5) {
      starCounts[stars]++;
    }
  });

  const totalReviews = data.length;
  const totalStars = data.reduce((sum, r) => sum + r.rating, 0);
  const companyReview = totalReviews > 0 ? totalStars / totalReviews : 0;

  const reviewBreakdown = {
    oneStar: starCounts[1],
    twoStar: starCounts[2],
    threeStar: starCounts[3],
    fourStar: starCounts[4],
    fiveStar: starCounts[5],
  };

  const starKeyMap: Record<1 | 2 | 3 | 4 | 5, keyof typeof reviewBreakdown> = {
    1: "oneStar",
    2: "twoStar",
    3: "threeStar",
    4: "fourStar",
    5: "fiveStar",
  };

  const getPercentage = (count: number) => {
    return totalReviews > 0 ? ((count / totalReviews) * 100).toFixed(0) : "0";
  };

  const handleCheckboxChange = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]
    );
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm w-full max-w-xs">
      <div className="flex items-center gap-3">
        <FontAwesomeIcon icon={solidStar} className="text-green-600 text-3xl" />
        <span className="text-3xl font-bold">{companyReview.toFixed(1)}</span>
      </div>

      <p className="text-xl text-gray-800 font-bold my-2">All Reviews</p>
      <p className="text-md text-gray-600">
        {totalReviews} total •{" "}
        <Link href={"/"} className="text-blue-600 hover:underline">
          Write a review
        </Link>
      </p>

      <div className="mt-4 space-y-1">
        {([5, 4, 3, 2, 1] as const).map((star) => {
          const percent = getPercentage(reviewBreakdown[starKeyMap[star]]);
          const isChecked = selectedStars.includes(star);
          return (
            <div
              key={star}
              className="flex items-center gap-3 cursor-pointer group px-0 py-0 rounded hover:bg-gray-100"
              onClick={() => handleCheckboxChange(star)}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => handleCheckboxChange(star)}
                className="w-5 h-5 accent-green-600 cursor-pointer"
                onClick={(e) => e.stopPropagation()} // Prevent row click
              />
              <span className="text-md w-14">{star}-star</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-black rounded-full"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-sm w-10 text-right text-gray-600">
                {percent}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StarsCardFilter;
