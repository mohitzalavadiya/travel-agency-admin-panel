import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file uploaded" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload directly to Cloudinary
    const cloudinaryUrl = await uploadToCloudinary(buffer);

    return NextResponse.json({
      success: true,
      url: cloudinaryUrl,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Failed to upload to Cloudinary";
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    );
  }
}
