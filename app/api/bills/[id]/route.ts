import connectToDatabase from "@/lib/db";
import { Bill } from "@/models/Bill";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const bill = await Bill.findById(id);
    if (!bill) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(bill);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bill" }, { status: 500 });
  }
}
