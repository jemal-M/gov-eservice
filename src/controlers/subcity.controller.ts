import { Request,Response } from "express";
import Subcity from "../models/Subcity";
export const createsubcity=async (req:Request,res:Response)=>{
    const subcity=await Subcity.create(req.body);
    res.status(201).json(subcity);
}

export const getSubcities=async(req:Request,res:Response)=>{
    const subcities=Subcity.find().populate("zone");
    res.json(subcities);
}

export const getSubcity=async(req:Request,res:Response)=>{
    const subcity=Subcity.findById(req.params.id).populate("zone");
    res.json(subcity);
}

export const updatesubcity=async(req:Request,res:Response)=>{
    const subcity=await Subcity.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(subcity);
}

export const deleteSubcity=async(req:Request,res:Response)=>{
    await Subcity.findByIdAndDelete(req.params.id);
    res.json({message:"Subcity Deleted Successfully"});
}
