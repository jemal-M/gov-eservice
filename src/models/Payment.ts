import { Schema, Document, model } from "mongoose";

export interface IPayment extends Document {
    request: Schema.Types.ObjectId;
    amount: number;
    method: "TELEBIRR" | "CBE_BIRR" | 'BANK';
    transactionRef?: String;
    status: "PENDING" | "PAID" | "FAILED";
    paidAt: Date;
}

const paymentSchema = new Schema<IPayment>({
    request: { type: Schema.Types.ObjectId, ref: "ServiceRequest" },
    amount: Number,
    method: {
        type: String,
        enum: ["TELEBIRR", "CBE_BIRR", "BANK"]
    },
    transactionRef: String,
    status: {
        type: String,
        enum: ["PENDING", "PAID", "FAILED"], default: "PENDING"
    },
    paidAt: Date

},
    { timestamps: true }
);


export default model<IPayment>("Payment", paymentSchema);