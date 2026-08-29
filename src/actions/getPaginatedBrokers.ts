"use server";

import { companyProfileData } from "@/src/data/companyPofile";
import { CompanyDetails } from "../types/company";

export async function getPaginatedBrokers(page: number, perPage: number) {
  const start = (page - 1) * perPage;
  const end = start + perPage;

  const filteredData = companyProfileData.filter(
    (item) => item.companyInfo.isLicenses === false
  );

  const data: CompanyDetails[] = filteredData.slice(start, end);
  return {
    success: true,
    payload: data,
    total: companyProfileData.length,
    message: "No Review data found",
  };
}
