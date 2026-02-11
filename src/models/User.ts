import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  firstName: String,
  middleName: String,
  lastName: String,
  nationalId?: String,
  phone: String,
  email: String,
  password: string,
  role: "CITIZEN" | "CLERK" | "OFFICER" | "ADMIN" | "SUPER_ADMIN",
  region?: Schema.Types.ObjectId,
  woreda?: Schema.Types.ObjectId,
  office?: Schema.Types.ObjectId,
  profileImage?: String
}

const userSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  middleName: { type: String, required: true },
  lastName: { type: String, required: true },
  nationalId: { type: String, unique: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['CITIZEN', 'CLERK', 'OFFICER', 'ADMIN', 'SUPER_ADMIN'], default: "CITIZEN" },
  region: { type: Schema.Types.ObjectId, ref: "Region" },
  woreda: { type: Schema.Types.ObjectId, ref: "Woreda" },
  office: { type: Schema.Types.ObjectId, ref: "Office" },
  profileImage: String
},
  { timestamps: true });

export default model<IUser>("User", userSchema);