
import NutritionSystem from "../models/nutritionSystem

export const getNutritionSystems = async (req , res) => {
   
   try {
      const nutritionSystems = await NutritionSource.find({});
      // console.log("coatches before :",nutritionSources);
      if(nutritionSystems?.length > 0) {
         console.log("nutritionSystems :",nutritionSystems)
         res.status(200).json(nutritionSystems)
      }
      else
         res.status(400).json({message:"no nutritionSystems found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}