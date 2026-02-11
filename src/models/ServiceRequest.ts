import { Schema, Document, model } from "mongoose";
export interface IServiceRequest extends Document {
    citizen: Schema.Types.ObjectId;
    service: Schema.Types.ObjectId;
    status: "PENDING" | "REVIEWED" | "APPROVED" | "REJECTED";
    assignedClerk?: Schema.Types.ObjectId;
    assignedOfficer?: Schema.Types.ObjectId;
    submitedAt?: Date;
    completedAt?: Date;
}

const requestSchema = new Schema<IServiceRequest>({
    citizen: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    status: { type: String, enum: ["PENDING", "REVIEWED", "APPROVED", "REJECTED"], default: "PENDING" },
    assignedClerk: { type: Schema.Types.ObjectId, ref: "User" },
    assignedOfficer: { type: Schema.Types.ObjectId, ref: "User" },
    submitedAt: Date,
    completedAt: Date
},
    { timestamps: true });

export default model<IServiceRequest>("IServiceRequest", requestSchema);