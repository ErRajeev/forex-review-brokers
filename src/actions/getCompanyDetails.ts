"use server";

import { companyProfileData } from "@/src/data/companyPofile";
import { CompanyDetails } from "@/src/types/company";

export async function getCompanyDetails(id: string) {
  try {
    const company = companyProfileData.find(
      (company) => company.companyUrl === id
    );

    if (!company) {
      return {
        success: false,
        payload: null,
        message: "Company not found",
      };
    }

    return {
      success: true,
      payload: company as CompanyDetails,
      message: "Company details found",
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // console.error("Error fetching company details:", error);
    return {
      success: false,
      payload: null,
      message: "Error fetching company details",
    };
  }
}
