
// import mongoose from "mongoose";
import UserSystem from "../models/userSystem";

export const getUserSystems = async (req , res) => {
   
   try {
      const userSystems = await UserSystem.find({});
      // console.log("coatches before :",coatches);
      if(userSystems?.length > 0) {
         console.log("userSystems :",userSystems)
         res.status(200).json(userSystems)
      }
      else
         res.status(400).json({message:"no userSystems found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}