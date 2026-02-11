import { Request,Response } from "express";
import Zone from "../models/Zone";
export const createZone=async(req:Request,res:Response)=>{
    const zone=await Zone.create(req.body);
    res.status(201).json(zone);
}

export const getZones=async(req:Request,res:Response)=>{
    const zones=Zone.find().populate("region");
    res.json(zones);

}
export const getZone=async(req:Request,res:Response)=>{
    const zones=Zone.findById(req.params.id).populate("region");
    res.json(zones);

}

export const updatZone=async(req:Request,res:Response)=>{
    const zone=Zone.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(zone);

}

export const deletZone=async(req:Request,res:Response)=>{
    await Zone.findByIdAndDelete(req.params.id);
    res.json({message:"Zone Deleted Successfully"})
}