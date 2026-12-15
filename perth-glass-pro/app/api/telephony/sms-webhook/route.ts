import { NextResponse } from "next/server";

export async function POST() {
  return new NextResponse("<Response></Response>", {
    headers: { "Content-Type": "text/xml" },
    status: 200,
  });
}
