import connectToDatabase from "@/lib/db";
import { Bill } from "@/models/Bill";
import { Product } from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    let query = {};
    if (search) {
      query = {
        $or: [
          { customerName: { $regex: search, $options: "i" } },
          { invoiceNumber: { $regex: search, $options: "i" } },
        ],
      };
    }

    const bills = await Bill.find(query).sort({ createdAt: -1 });
    return NextResponse.json(bills);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bills" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { customerName, items, subtotal, grandTotal } = body;

    // Generate Invoice Number
    const count = await Bill.countDocuments();
    const invoiceNumber = `INV-${new Date().getFullYear()}-${(count + 1)
      .toString()
      .padStart(4, "0")}`;

    const bill = await Bill.create({
      invoiceNumber,
      customerName,
      items,
      subtotal,
      grandTotal,
    });

    // Reduce product quantity
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { quantity: -item.quantity },
      });
    }

    return NextResponse.json(bill, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create bill" }, { status: 500 });
  }
}
