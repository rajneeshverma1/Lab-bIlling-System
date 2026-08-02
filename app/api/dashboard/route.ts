import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import { Product } from "@/models/Product";
import { Bill } from "@/models/Bill";

export async function GET() {
  try {
    await connectToDatabase();
    const totalProducts = await Product.countDocuments();
    const totalBills = await Bill.countDocuments();
    
    const bills = await Bill.find();
    const totalSales = bills.reduce((acc, bill) => acc + bill.grandTotal, 0);

    return NextResponse.json({ totalProducts, totalBills, totalSales });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 });
  }
}
