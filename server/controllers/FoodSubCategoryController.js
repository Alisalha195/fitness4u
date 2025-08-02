
import mongoose from "mongoose";
import FoodSubCategory from "../models/coatch.js";

export const getFoodSubCategories = async (req , res) => {
   
   try {
      const foodSubCategories = await FoodSubCategory.find({});
      // console.log("coatches before :",coatches);
      if(foodSubCategories?.length > 0) {
         console.log("foodSubCategories :",foodSubCategories)
         res.status(200).json(foodSubCategories)
      }
      else
         res.status(400).json({message:"no foodSubCategories found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}