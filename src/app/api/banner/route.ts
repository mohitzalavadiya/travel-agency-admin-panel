import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Banner from "@/models/Banner";

export async function GET() {
  try {
    await dbConnect();
    const banners = await Banner.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: banners });
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const newBanner = await Banner.create(body);
    return NextResponse.json({ success: true, data: newBanner }, { status: 201 });
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
