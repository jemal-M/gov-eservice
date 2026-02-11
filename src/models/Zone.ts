import { Schema, model, Document } from "mongoose";

export interface IZone extends Document {
    name: String,
    region: Schema.Types.ObjectId
}

const zoneSchema = new Schema<IZone>({
    name: { type: String, required: true },
    region: { type: Schema.Types.ObjectId, ref: "Region", required: true }
});

export default model<IZone>("Zone", zoneSchema);