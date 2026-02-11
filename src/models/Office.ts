import { Schema, Document, model } from "mongoose";

export interface IOffice extends Document {
    name: String;
    woreda: Schema.Types.ObjectId;
    officeType: String;
}

const officeSchema = new Schema<IOffice>({
    name: { type: String, required: true },
    woreda: { type: Schema.Types.ObjectId, ref: "Woreda", required: true },
    officeType: { type: String, required: true }
});

export default model<IOffice>("Office", officeSchema);