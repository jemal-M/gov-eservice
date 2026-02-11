import { Schema, model, Document } from "mongoose";
export interface IService extends Document {
    name: String;
    description?: String;
    office: Schema.Types.ObjectId;
    fee: number;
    processingDays: number;
    requiredDocuments: String[];
    isActive: boolean;
}
const serviceSchema = new Schema<IService>({
    name: { type: String, required: true },
    description: String,
    office: { type: Schema.Types.ObjectId, ref: "Office", required: true },
    fee: { type: Number, default: 0 },
    processingDays: Number,
    requiredDocuments: [String],
    isActive: { type: Boolean, default: true }


});

export default model<IService>("Service", serviceSchema);