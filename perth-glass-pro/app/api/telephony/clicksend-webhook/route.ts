import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ status: "automation_disabled" }, { status: 200 });
}
