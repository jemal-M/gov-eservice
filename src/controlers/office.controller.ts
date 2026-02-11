import { Request,Response } from "express";

import Office from "../models/Office";
export const createOffice=async(req:Request,res:Response)=>{
    const office=await Office.create(req.body);
    res.status(201).json(office);
}

export const getOffices=async(req:Request,res:Response)=>{
    const offices=await Office.find();
    res.status(200).json(offices);
}

export const getOffice=async(req:Request,res:Response)=>{
    const office=await Office.findById(req.params.id);
    res.status(200).json(office);
}

export const updateOffice=async(req:Request,res:Response)=>{
    const office=await Office.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json(office);
}

export const deleteOffice=async(req:Request,res:Response)=>{
    await Office.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"office deleted successfully"});
}