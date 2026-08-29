"use server";

import { ReviewData } from "@/src/data/companyPofile";
import { userReview } from "../types/company";

export const getLatestReviews = async () => {
  try {
    const allReviewData: userReview[] = ReviewData.slice(0, 8);

    if (!allReviewData || allReviewData.length === 0) {
      return {
        success: false,
        payload: null,
        message: "No Review data found",
      };
    }

    return {
      success: true,
      payload: allReviewData,
      message: "All Reviews found",
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // console.error("Error fetching company details:", error);
    return {
      success: false,
      payload: null,
      message: "Error fetching Review details",
    };
  }
};
