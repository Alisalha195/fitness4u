
import mongoose from "mongoose";
  const {Schema} = mongoose;
 const FoodSchema = new Schema({
    name : {
      type:String 
    }
   //  date: { type: Date, default: Date.now },

 });
const Food = mongoose.model("Food", FoodSchema);
export default Food;