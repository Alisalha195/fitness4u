
import TrainingPlan from "../models/trainingPlan.js";

export const getTrainingPlans = async (req , res) => {
   
   try {
      const trainingPlans = await TrainingPlan.find({});
      // console.log("coatches before :",coatches);
      if(trainingPlans?.length > 0) {
         console.log("trainingPlans :",trainingPlans)
         res.status(200).json(trainingPlans)
      }
      else
         res.status(400).json({message:"no trainingPlans found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}