
// import mongoose from "mongoose";
import Coatch from "../models/coatch.js";

export const getCoatches = async (req , res) => {
   
   try {
      const coatches = await Coatch.find({});
      console.log("coatches before :",coatches);
      if(coatches?.length > 0) {
         console.log("coatches :",coatches)
         res.status(200).json(coatches)
      }
      else
         res.status(400).json({message:"no coatches found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}