
import mongoose from "mongoose";
  const {Schema} = mongoose;
 const FoodSubCategorySchema = new Schema({
    email: {
      type: String,
      required: true,
      unique: true
    },
    firstname : {
      type : String,
      required: true
    },
    lastname : {
      type : String,
      required: true
    },
    age : {
      type : Number,
      required: false
    },
    breifInfo: {
      type : String,
      required: false
    },
    image: {
      type : String,
      required: false,
    },
   //  date: { type: Date, default: Date.now },

 });
const FoodSubCategory = mongoose.model("FoodSubCategory", FoodSubCategorySchema);
export default FoodSubCategory;