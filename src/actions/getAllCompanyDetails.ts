"use server";

import { companyProfileData } from "@/src/data/companyPofile";
import { CompanyDetails } from "@/src/types/company";

export async function getAllCompanyDetails() {
  try {
    const allCompany: CompanyDetails[] = companyProfileData.slice(0, 8); // Fetching company data from the local data file

    if (!allCompany || allCompany.length === 0) {
      return {
        success: false,
        payload: null,
        message: "No company data found",
      };
    }

    return {
      success: true,
      payload: allCompany,
      message: "All company details found",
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
