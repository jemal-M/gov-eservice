import { Request,Response } from "express";
import Payment from "../models/Payment";
export const createPayment=async(req:Request,res:Response)=>{
    const payment=Payment.create(req.body);
    res.status(201).json(payment);
}

export const getPayments=async(req:Request,res:Response)=>{
    const payments=await Payment.find().populate("request");
    res.json(payments);

}

export const updatePaymentStatus=async(req:Request,res:Response)=>{
const payment=await Payment.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});
res.json(payment);
}
