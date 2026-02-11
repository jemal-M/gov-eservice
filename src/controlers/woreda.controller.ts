import { Request,Response } from "express";
import Woreda from "../models/woreda";
export const createWoreda=async (req:Request,res:Response)=>{
    const woreda=await Woreda.create(req.body);
res.json(woreda);

}

export const getWoreds=async(req:Request,res:Response)=>{
    const woreds=Woreda.find().populate("subcity");
    res.json(woreds);
}

export const getWoreda=async(req:Request,res:Response)=>{
    const woreda=Woreda.findById(req.params.id).populate("subcity");
    res.json(woreda);
}

export const updateWoreda=async(req:Request,res:Response)=>{
    const woreda=Woreda.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(woreda);
}

export const deletWored=async(req:Request,res:Response)=>{
    await Woreda.findByIdAndDelete(req.params.id);
    res.json({message:"Woreda deleted successfully"})
}