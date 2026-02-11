import { Request,Response } from "express";
import User from "../models/User";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const register=async (req:Request,res:Response)=>{
    try {
        const {firstName,middleName,lastName,phone,email,password}=req.body;
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({
            firstName,
            middleName,
            lastName,
            phone,
            email,
            password:hashedPassword
        });
        res.status(201).json({message:"User registered Successfully",user:user});
    } catch (error) {
        res.status(500).json({error:error})
    }
}

export const login=async(req:Request,res:Response)=>{
    try {
        const {phone,password}=req.body;
        const user=await User.findOne({phone});
        if(!user) return res.status(404).json({message:"User Not found"});
        const match=await bcrypt.compare(password,user.password);

        if(!match){
            return res.status(401).json({message:"ncalid creedentials"});
        }

        const token =jwt.sign(
            {id:user._id,role:user.role},
            process.env.JWT_SECRET!,
            {expiresIn:"2d"}
        );

        res.status(200).json({user,token});
    } catch (error) {
        res.status(500).json(error);
    }
}