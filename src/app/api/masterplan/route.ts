import { NextResponse } from "next/server";
import { validatePlotHold } from "@/lib/validations/enquiry";

const MASTERPLAN_PLOTS = [
  { id: "101", number: "Plot 101", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "East Facing", price: "₹1.08 Cr", status: "Available", category: "Standard" },
  { id: "102", number: "Plot 102", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "North Facing", price: "₹1.35 Cr", status: "Available", category: "Standard" },
  { id: "103", number: "Plot 103", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "East Corner", price: "₹2.28 Cr", status: "Reserved", category: "Corner Premium" },
  { id: "104", number: "Plot 104", size: "2,400 sq.ft", dimensions: "40' x 60'", facing: "North Facing", price: "₹2.16 Cr", status: "Available", category: "Park Facing" },
  { id: "105", number: "Plot 105", size: "4,000 sq.ft", dimensions: "50' x 80'", facing: "East Facing", price: "₹3.80 Cr", status: "Available", category: "Corner Premium" },
  { id: "106", number: "Plot 106", size: "1,200 sq.ft", dimensions: "30' x 40'", facing: "West Facing", price: "₹1.02 Cr", status: "Sold", category: "Standard" },
  { id: "107", number: "Plot 107", size: "1,500 sq.ft", dimensions: "30' x 50'", facing: "East Facing", price: "₹1.38 Cr", status: "Available", category: "Park Facing" },
  { id: "108", number: "Plot 108", size: "3,000 sq.ft", dimensions: "50' x 60'", facing: "North East Corner", price: "₹2.85 Cr", status: "Available", category: "Corner Premium" },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    totalPlots: MASTERPLAN_PLOTS.length,
    availableCount: MASTERPLAN_PLOTS.filter((p) => p.status === "Available").length,
    plots: MASTERPLAN_PLOTS,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validatePlotHold(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Plot reservation validation failed",
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    const plot = MASTERPLAN_PLOTS.find((p) => p.id === validation.data.plotId);
    if (!plot) {
      return NextResponse.json(
        { success: false, error: "Plot ID not found in masterplan inventory" },
        { status: 444 }
      );
    }

    if (plot.status !== "Available") {
      return NextResponse.json(
        { success: false, error: `Plot ${plot.number} is already ${plot.status.toLowerCase()}` },
        { status: 409 }
      );
    }

    plot.status = "Reserved";

    return NextResponse.json(
      {
        success: true,
        message: `Plot ${plot.number} (${plot.dimensions}) is locked for 48 hours under buyer ${validation.data.buyerName}.`,
        reservationToken: `HOLD-${plot.id}-${Date.now().toString().slice(-4)}`,
        plot,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
