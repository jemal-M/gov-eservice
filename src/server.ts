import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("government service api runing")
});
connectDB();

app.listen(process.env.PORT,()=>{
    console.log(`server running on http://localhost:${process.env.PORT}`);
    
})