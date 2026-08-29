import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import {
  faStarHalfAlt,
  faStar as solidStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type StarPrintProps = {
  rating: number;
};

export default function StarPrint({ rating }: StarPrintProps) {
  const validRating = Math.min(Math.max(rating, 0), 5);
  const fullStars = Math.floor(validRating);
  const hasHalfStar = validRating % 1 >= 0.25 && validRating % 1 < 0.75;
  const roundedFullStars = validRating % 1 >= 0.75 ? fullStars + 1 : fullStars;
  const emptyStars = 5 - roundedFullStars - (hasHalfStar ? 1 : 0);

  return (
    <div
      className="flex gap-1 text-green-500"
      aria-label={`Rating: ${validRating} out of 5`}
    >
      {[...Array(roundedFullStars)].map((_, i) => (
        <FontAwesomeIcon key={`full-${i}`} icon={solidStar} />
      ))}
      {hasHalfStar && <FontAwesomeIcon icon={faStarHalfAlt} />}
      {[...Array(emptyStars)].map((_, i) => (
        <FontAwesomeIcon key={`empty-${i}`} icon={regularStar} />
      ))}
    </div>
  );
}
