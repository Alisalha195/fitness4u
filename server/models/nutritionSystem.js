
import mongoose from "mongoose";
  
 const NutritionSystemSchema = new mongoose.Schema({
   
    id: {
      type: Number,
      required: true,
      unique:true
    },
    name: {
      type: String,
      required: true,
    },
    goal: {
      type: String,
      required: true,
    },
    calories : {
      type : Number,
      required: true
    },
    protein : {
      type : Number,
      required: true
    },
    carb : {
      type : Number,
      required: true
    },
    
    fats: {
      type : Number,
      required: true
    },
    
    mealPlan: [{
      time: String,
      Meal:String,
      calories:Number ,
      foods :[String],
    }] ,
    
    date: { type: Date, default: Date.now },

 });
const NutritionSystem = mongoose.model("NutritionSystem", NutritionSystemSchema);
export default NutritionSystem;