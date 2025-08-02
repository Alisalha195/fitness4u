
import mongoose from "mongoose";
  
 const NutritionSourceSchema = new mongoose.Schema({
   
    
    name: {
      type: String,
      required: true,
    },
    sourceCategory : {
      type: String,
      required: true,
    },
    foods : [{
      id: String,
      name: String,
      protein: Number,
      fats: Number,
      carbs: Number,
      calories: Number,
      notes:String
      
    }],
    image : {
      type:String
    },
    
    date: { type: Date, default: Date.now },

 });
const NutritionSource = mongoose.model("NutritionSource", NutritionSourceSchema);
export default NutritionSource;