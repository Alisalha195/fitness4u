
import Exercise from "../models/exercise";

export const getExercises = async (req , res) => {
   
   try {
      const exercises = await Exercise.find({});
      // console.log("coatches before :",coatches);
      if(exercises?.length > 0) {
         console.log("coatches :",exercises)
         res.status(200).json(exercises)
      }
      else
         res.status(400).json({message:"no exercises found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}