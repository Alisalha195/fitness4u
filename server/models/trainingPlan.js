
import mongoose from "mongoose";
 
const TrainingPlanSchema = new mongoose.Schema({     
  id: {
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true,
  },
  duration: {
    type : String,
    required: true,
  },
  description: {
    type : String,
    required: false
  },
  
  programs : [{
   day : String,
   muscles : String,
   exercises : [String]
  }],
  
  
  date: { type: Date, default: Date.now },
});
 
const TrainingPlan = mongoose.model("TrainingPlan", TrainingPlanSchema);
export default TrainingPlan;