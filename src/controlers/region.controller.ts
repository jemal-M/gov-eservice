import { Request,Response } from "express";
import Region from "../models/Region";
export const createRegion=async (req:Request,res:Response)=>{
    const region=await Region.create(req.body);
    res.status(201).json(region);
}

export const getregions=async(req:Request,res:Response)=>{
const regions=await Region.find();
    res.status(200).json(regions);
}

export const getregion=async(req:Request,res:Response)=>{
const region=await Region.findById(req.params.id);
    res.status(200).json(region);
}

export const updateregion=async(req:Request,res:Response)=>{
const region=await Region.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json(region);
}


export const deleteregion=async (req:Request,res:Response)=>{
await Region.findByIdAndDelete(req.params.id);
res.json({message:"region deleted successfully"})
}