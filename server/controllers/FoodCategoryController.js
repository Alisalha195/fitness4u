
import FoodCategory from "../models/foodCategory";

export const getFoodCategories = async (req , res) => {
   
   try {
      const foodCategories = await FoodCategory.find({});
      // console.log("coatches before :",coatches);
      if(foodCategories?.length > 0) {
         console.log("foodCategories :",foodCategories)
         res.status(200).json(foodCategories)
      }
      else
         res.status(400).json({message:"no foodCategories found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}