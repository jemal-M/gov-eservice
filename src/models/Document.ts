import { Schema, Document, model } from "mongoose";
export interface IDocument extends Document {
    request: Schema.Types.ObjectId,
    fileName: String;
    filePath: String;
    fileTypa: String;
    uploadedBy: Schema.Types.ObjectId
}

const documentSchema = new Schema<IDocument>({
    request: { type: Schema.Types.ObjectId, ref: "ServiceRequest" },
    fileName: String,
    filePath: String,
    fileTypa: String,
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User" }

},
    { timestamps: true }
);

export default model<IDocument>('document', documentSchema);