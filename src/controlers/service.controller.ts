import { Request,response,Response } from "express";
import Service from "../models/Service";
export const createService=async (req:Request,res:Response)=>{
    const service=await Service.create(req.body);
    res.status(201).json(service);
}

export const getServices=async(req:Request,res:Response)=>{
    const services=await Service.find();
    res.status(200).json(services);
}
export const getService=async(req:Request,res:Response)=>{
    const service=await Service.findById(req.params.id);
    res.status(200).json(service);
}

export const updateService=async(req:Request,res:Response)=>{
    const service=await Service.findById(req.params.id);
    res.status(200).json(service);
}

export const deletService=async(req:Request,res:Response)=>{
await Service.findByIdAndDelete(req.params.id);
res.status(200).json({message:'service deleted successfully'});
}