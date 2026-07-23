import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/validations/enquiry";

// In-memory store for demonstrations / local environment
const enquiryDb: Array<any> = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateEnquiry(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    const enquiryRecord = {
      id: `SG-${Date.now().toString().slice(-6)}`,
      ...validation.data,
      status: "NEW_ENQUIRY",
      createdAt: new Date().toISOString(),
    };

    enquiryDb.push(enquiryRecord);

    return NextResponse.json(
      {
        success: true,
        message: "Your site visit request has been logged successfully with Suprath Gowda Concierge.",
        enquiry: enquiryRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    total: enquiryDb.length,
    enquiries: enquiryDb,
  });
}
