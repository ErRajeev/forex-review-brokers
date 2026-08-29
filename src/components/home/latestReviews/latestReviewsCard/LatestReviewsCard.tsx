import avtar from "@/public/image/avtar/avtar.png";
import { userReview } from "@/src/types/company";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-1 text-green-400">
      {[...Array(fullStars)].map((_, i) => (
        <FontAwesomeIcon
          className="w-5 h-5"
          key={`full-${i}`}
          icon={solidStar}
        />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <FontAwesomeIcon
          className="w-5 h-5"
          key={`empty-${i}`}
          icon={regularStar}
        />
      ))}
    </div>
  );
};

export default function LatestReviewsCard({ review }: { review: userReview }) {
  return (
    <div className="bg-gray-50 border border-gray-200 p-5 rounded-md shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-xl">
            {review.author.name}
          </h3>
          {renderStars(review.rating ?? 0)}
        </div>
        <p className="text-slate-900 text-md mb-2">{review.headline}</p>
        <p className="text-gray-500 text-sm mb-6">{review.reviewBody}</p>
      </div>

      <Link
        href={`/company-profile/${review.companyUrl}`}
        className="flex items-center py-2 ps-2 gap-3 bg-white border border-gray-200 rounded-lg"
      >
        {review.author.authorImage && (
          <Image
            height={100}
            width={100}
            src={review.author?.authorImage || avtar}
            alt={`${review.author.name} Logo`}
            className="w-10 h-10 rounded-full object-cover"
          />
        )}
        <div className="flex flex-col">
          <span className="text-gray-900 font-semibold text-sm">
            {review.companyName}
          </span>
          <span className="text-gray-500 text-xs">{review.companyUrl}</span>
        </div>
      </Link>
    </div>
  );
}
