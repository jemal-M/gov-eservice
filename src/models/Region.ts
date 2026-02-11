import { Schema,model,Document } from "mongoose";
export interface IRegion extends Document{
    name:String,
    code?:String
}

const regionSchema=new Schema<IRegion>({
    name:{type:String,required:true},
    code:{type:String,required:true}
});

export  default model<IRegion>("Region",regionSchema);

