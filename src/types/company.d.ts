export interface CompanyDataType {
  id: number;
  claimed?: boolean;
  name: string;
  logo: string;
  companyUrl: string;
  minDeposit?: number;
  maxLeverage?: string;
  totalReview?: number;
  averageReview?: number;
}

export interface CompanyDetails extends CompanyDataType {
  companyInfo: {
    description: string;
    foundedYear?: string;
    address: string;
    phoneNo: string;
    email: string;
    tradingPlatforms?: string[];
    regulation?: string[];
    isLicenses?: boolean;
  };
  ratings?: {
    oneStar?: number;
    twoStar?: number;
    threeStar?: number;
    fourStar?: number;
    fiveStar?: number;
  };
  socialLinks?: {
    facebook: string;
    x: string;
    linkdin: string;
  };
}
export interface userReview {
  reviewId: string;
  companyName: string;
  companyUrl: string;
  headline: string;
  reviewBody: string;
  rating: number;
  author: {
    name: string;
    email: string;
    authorImage: string; // corrected spelling from 'autherImage' to 'authorImage'
  };
  dates?: {
    experiencedDate: string;
    publishedDate: string;
    updatedDate: string;
  };

  flag: boolean;
  useful: number;
}
