import { Request,Response } from "express";
import ServiceRequest from "../models/ServiceRequest";
export const createRequest=async(req:Request,res:Response)=>{
    const request =await ServiceRequest.create({
        citizen:req.body.citizen,
        service:req.body.service,
        submitedAt:new Date()
    });
    res.status(201).json(request);

}

export const getRequests=async(req:Request,res:Response)=>{
    const requests=await ServiceRequest.find().
    populate('citizen').populate('service');
    res.json(requests);
}

export const getRequest=async(req:Request,res:Response)=>{
    const requests=await ServiceRequest.findById(req.params.id).
    populate('citizen').populate('service');
    res.json(requests);
}

export const updateRequeststatus=async(req:Request,res:Response)=>{
    const requests=await ServiceRequest.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});
    res.status(200).json(requests);
}