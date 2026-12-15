import { NextResponse } from "next/server";

const DISABLED_RESPONSE = { error: "Live chat and AI automation are disabled" };

export async function POST() {
  return NextResponse.json(DISABLED_RESPONSE, { status: 503 });
}

export async function GET() {
  return NextResponse.json(DISABLED_RESPONSE, { status: 503 });
}
