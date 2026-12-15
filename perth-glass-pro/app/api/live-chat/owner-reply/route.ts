import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Live chat and AI automation are disabled" },
    { status: 503 }
  );
}
