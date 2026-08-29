// app/api/brokers/route.ts
import { NextResponse } from "next/server";
import { getPaginatedBrokers } from "@/src/actions/getPaginatedBrokers";

const MAX_PER_PAGE = 100;
const DEFAULT_PER_PAGE = 4;
const DEFAULT_PAGE = 1;

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const pageParam = url.searchParams.get("page");
    const perPageParam = url.searchParams.get("perPage");

    // parse and validate page
    const page = pageParam ? parseInt(pageParam, 10) : DEFAULT_PAGE;
    if (isNaN(page) || page < 1) {
      return NextResponse.json(
        { success: false, message: "`page` must be a positive integer" },
        { status: 400 }
      );
    }

    // parse and validate perPage
    const perPage = perPageParam
      ? parseInt(perPageParam, 10)
      : DEFAULT_PER_PAGE;
    if (isNaN(perPage) || perPage < 1) {
      return NextResponse.json(
        { success: false, message: "`perPage` must be a positive integer" },
        { status: 400 }
      );
    }
    if (perPage > MAX_PER_PAGE) {
      return NextResponse.json(
        {
          success: false,
          message: `\`perPage\` cannot exceed ${MAX_PER_PAGE}`,
        },
        { status: 400 }
      );
    }

    // Fetch paginated data
    const { payload, total, success, message } = await getPaginatedBrokers(
      page,
      perPage
    );

    if (!success) {
      // your getPaginatedBrokers can return { success: false, message }
      return NextResponse.json(
        { success: false, message: message || "Failed to fetch brokers" },
        { status: 500 }
      );
    }

    // Calculate total pages
    const totalPages = Math.ceil(total / perPage);

    // If requested page is beyond the last page, return empty array
    const data = page > totalPages ? [] : payload;

    return NextResponse.json(
      {
        success: true,
        data,
        page,
        perPage,
        total,
        totalPages,
        hasNextPage: page < totalPages,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
        },
      }
    );
  } catch (error) {
    console.error("API /api/brokers error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
