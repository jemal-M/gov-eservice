import { Schema,Document,model } from "mongoose";


export interface  ISubcity extends Document{
name:String,zone:Schema.Types.ObjectId
}

const subcitySchema=new Schema<ISubcity>({
    name:{type:String,required:true},
    zone:{type:Schema.Types.ObjectId,ref:"Zone",required:true}
});

export default model<ISubcity>("Subcity",subcitySchema);