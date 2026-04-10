import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Destination from "@/models/Destination";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: Params) {
  try {
    await dbConnect();
    const { id } = await params;
    const destination = await Destination.findById(id);
    if (!destination) {
      return NextResponse.json({ success: false, message: "Destination not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: destination });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const destination = await Destination.findByIdAndUpdate(id, body, { new: true });
    if (!destination) {
      return NextResponse.json({ success: false, message: "Destination not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: destination });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Params) {
  try {
    await dbConnect();
    const { id } = await params;
    const destination = await Destination.findByIdAndDelete(id);
    if (!destination) {
      return NextResponse.json({ success: false, message: "Destination not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Destination deleted" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
