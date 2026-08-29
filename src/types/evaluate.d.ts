export type reviewDataType = {
  companyUrl: string;
  name: string;
  email: string;
};

export type reviewDataWithOtpType = {
  otp: string;
  companyUrl: string;
  rating: number;
  review: string;
  title: string;
  name: string;
  email: string;
  dateOfExperience: string;
};

export type OtpStoreType = {
  email: string;
  otp: string;
};
