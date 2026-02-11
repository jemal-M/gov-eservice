import { Schema, model, Document } from "mongoose";
export interface IWored extends Document {
    name: String;
    subcity: Schema.Types.ObjectId
}

const woredaSchema = new Schema<IWored>({
    name: { type: String, required: true },
    subcity: { type: Schema.Types.ObjectId, ref: "Subcity", required: true }
});
export default model<IWored>("Woreda", woredaSchema);
