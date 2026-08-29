import avtar from "@/public/image/avtar/avtar.png";
import StarPrint from "@/src/components/functionalComponent/StarPrint";
import { userReview } from "@/src/types/company";
import { faFlag, faThumbsUp } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

interface ReviewCardProps {
  review: userReview;
}

const CustomerReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 max-w-[600px] w-full flex flex-col gap-3">
      {/* Header: Reviewer + Date */}
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-3">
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
            <h2 className="text-lg font-semibold">{review.author.name}</h2>
          </div>
        </div>
        <p className="text-sm text-gray-400">{review.dates?.publishedDate}</p>
      </div>

      {/* Star rating */}
      <div className="flex gap-1 text-green-500">
        <StarPrint rating={review.rating ?? 0} />
      </div>

      {/* Full Review text */}
      <div className="text-gray-700 text-md">{review.reviewBody}</div>

      {/* Experience Date */}
      <div className="text-sm text-gray-400 italic">
        Experience: {review.dates?.experiencedDate}
      </div>

      {/* Bottom actions */}
      <div className="flex gap-4 mt-2">
        <button className="text-sm text-gray-600 flex items-center gap-1 hover:text-green-600">
          <FontAwesomeIcon icon={faThumbsUp} /> Useful
        </button>
        <button className="text-sm text-gray-600 flex items-center gap-1 hover:text-red-500">
          <FontAwesomeIcon icon={faFlag} /> Flag
        </button>
      </div>
    </div>
  );
};

export default CustomerReviewCard;
