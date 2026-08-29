"use client";

import { userReview } from "@/src/types/company";
import axios from "axios";
import { useEffect, useState } from "react";
import CustomerReviewCard from "./customerReviewCard/CustomerReviewCard";
import StarsCardFilter from "./starsCardFilter/StarsCardFilter";

const AllReviewsPage = ({ companyId }: { companyId: string }) => {
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [allReviewData, setAllReviewData] = useState<userReview[]>([]);
  const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

  useEffect(() => {
    const fetchFilteredReviews = async () => {
      try {
        const starsParam =
          selectedStars.length > 0 ? `?stars=${selectedStars.join(",")}` : "";
        const res = await axios.get(
          `${NEXT_PUBLIC_BASE_URL}/api/v1/company/${companyId}/${starsParam}`
        );
        setAllReviewData(res.data.payload.reviews.data || []);
      } catch (error) {
        console.error("Error fetching filtered reviews:", error);
      }
    };
    fetchFilteredReviews();
  }, [NEXT_PUBLIC_BASE_URL, companyId, selectedStars]);

  return (
    <div
      id="all-reviews-section"
      className="grid grid-cols-1 md:grid-cols-6 mb-8 px-7 md:px-0"
    >
      <div className="hidden md:block md:col-span-1"></div>
      <div className="col-span-1 md:col-span-4 grid grid-cols-1 md:grid-cols-6 gap-4 mt-6">
        <div className="col-span-1 md:col-span-2">
          <div className="md:sticky md:top-20">
            <StarsCardFilter
              data={allReviewData}
              selectedStars={selectedStars}
              setSelectedStars={setSelectedStars}
            />
          </div>
        </div>
        <div className="col-span-1 md:col-span-4 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-6">
            {allReviewData.map((review, index) => (
              <CustomerReviewCard key={index} review={review} />
            ))}
          </div>
        </div>
      </div>
      <div className="hidden md:block md:col-span-1"></div>
    </div>
  );
};

export default AllReviewsPage;
