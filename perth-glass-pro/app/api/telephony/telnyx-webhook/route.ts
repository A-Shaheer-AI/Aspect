import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { received: true, automation_disabled: true },
    { status: 200 }
  );
}
