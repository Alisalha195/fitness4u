
import NutritionSource from "../models/nutritionSource";

export const getNutritionSources = async (req , res) => {
   
   try {
      const nutritionSources = await NutritionSource.find({});
      // console.log("coatches before :",nutritionSources);
      if(nutritionSources?.length > 0) {
         console.log("nutritionSources :",nutritionSources)
         res.status(200).json(nutritionSources)
      }
      else
         res.status(400).json({message:"no nutritionSources found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}