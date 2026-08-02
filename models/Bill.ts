import mongoose, { Document, Model, Schema } from "mongoose";

export interface IBillItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface IBill extends Document {
  invoiceNumber: string;
  customerName: string;
  items: IBillItem[];
  subtotal: number;
  grandTotal: number;
  createdAt: Date;
}

const BillItemSchema = new Schema<IBillItem>({
  productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  total: { type: Number, required: true },
});

const BillSchema = new Schema<IBill>(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    items: { type: [BillItemSchema], required: true },
    subtotal: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

export const Bill: Model<IBill> =
  mongoose.models.Bill || mongoose.model<IBill>("Bill", BillSchema);
