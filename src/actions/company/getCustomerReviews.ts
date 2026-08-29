"use server";

import { ReviewData } from "@/src/data/companyPofile";
import { userReview } from "@/src/types/company";

export const getCustomerReviews = async (URL: string) => {
  try {
    const companyReviews: userReview[] = ReviewData.filter(
      (review) => review.companyUrl === URL
    ).slice(0, 3);

    if (companyReviews.length === 0) {
      return {
        success: false,
        payload: null,
        message: "No Company Review founded!",
      };
    }

    return {
      success: true,
      payload: companyReviews as userReview[],
      message: "No Company Review founded!",
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // console.error("Error fetching company details:", error);
    return {
      success: false,
      payload: null,
      message: "Error fetching company review details",
    };
  }
};
