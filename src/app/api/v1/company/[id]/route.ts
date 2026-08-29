import { companyProfileData } from "@/src/data/companyPofile";
import { ReviewData } from "@/src/data/companyPofile";
import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const searchParams = req.nextUrl.searchParams;
    const starParam = searchParams.get("stars");
    const stars = starParam ? parseInt(starParam, 10) : null;

    // console.log("xxxxxxxxxxxxxxxxxxxxxxxx", id);

    const company = companyProfileData.find(
      (company) => company.companyUrl === id
    );

    if (!company) {
      return errorResponse("Company not found", 404);
    }

    if (stars) {
      const reviews = ReviewData.filter(
        (review) => review.rating === stars && review.companyUrl === id
      );

      return new Response(
        JSON.stringify({
          success: true,
          payload: {
            company: company,
            reviews: {
              data: reviews,
              totalReviews: reviews.length,
              message: "Filtered reviews found for this company",
            },
          },
          queryParam: { stars }, // Optionally include it in the response
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        payload: {
          company: company,
          reviews: {
            data: ReviewData.filter((review) => review.companyUrl === id),
            totalReviews: ReviewData.filter(
              (review) => review.companyUrl === id
            ).length,
            message: "Reviews found for this company",
          },
        },
        queryParam: { stars }, // Optionally include it in the response
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("API Error:", error);
    return errorResponse("Internal Server Error", 500);
  }
}

function errorResponse(message: string, status: number = 500) {
  return new Response(
    JSON.stringify({
      success: false,
      payload: {},
      message: "Something went wrong!",
    }),
    {
      status,
      headers: { "Content-Type": "application/json" },
    }
  );
}
