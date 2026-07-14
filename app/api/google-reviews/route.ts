import { NextResponse } from "next/server";

import { fetchGoogleReviews } from "@/services/google-reviews";

export const revalidate = 3600;

export async function GET() {
  const summary = await fetchGoogleReviews();
  return NextResponse.json(summary);
}
