"use server";

import { ReviewData } from "@/src/data/companyPofile";

export type CompanyReviewStats = {
  reviewBreakdown: {
    oneStar: number;
    twoStar: number;
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
  totalReviews: number;
  averageRating: string;
};

export const getCompanyReviewStats = async (
  companyUrl: string
): Promise<
  | {
      success: true;
      payload: CompanyReviewStats;
      message: string;
    }
  | {
      success: false;
      payload: null;
      message: string;
    }
> => {
  try {
    const data = ReviewData.filter((r) => r.companyUrl === companyUrl);

    // Initialize counters and running sum
    const breakdown = {
      oneStar: 0,
      twoStar: 0,
      threeStar: 0,
      fourStar: 0,
      fiveStar: 0,
    };
    let sumRatings = 0;

    // Single-pass: count and sum
    for (const { rating } of data) {
      sumRatings += rating;
      switch (rating) {
        case 1:
          breakdown.oneStar++;
          break;
        case 2:
          breakdown.twoStar++;
          break;
        case 3:
          breakdown.threeStar++;
          break;
        case 4:
          breakdown.fourStar++;
          break;
        case 5:
          breakdown.fiveStar++;
          break;
      }
    }

    const totalReviews = data.length;
    const averageRating =
      totalReviews === 0 ? "0.0" : (sumRatings / totalReviews).toFixed(1);

    return {
      success: true,
      payload: {
        reviewBreakdown: breakdown,
        totalReviews,
        averageRating,
      },
      message: "Company Review Data found!",
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return {
      success: false,
      payload: null,
      message: "Error fetching company reviews",
    };
  }
};
