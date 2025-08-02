
import mongoose from "mongoose";
 
const ExerciseSchema = new mongoose.Schema({
  
   id : {
      type: Number,
      required: true
     },
   
   category : {
      type: String,
      required: true
   },
   
   name : {
      type: String,
      required: true
   },
   
   targetMuscles : {
      type: [String],
      required: true
   },
   
   description : {
    type: String,
    required: true
   },
   
   advice : {
      type: String,
      required: false
  },
  
   image: {
      type : String,
      required: false,
      default: "exercise"
   },
 
  date: { type: Date, default: Date.now },
});
 
const Exercise = mongoose.model("Exercise", ExerciseSchema);
export default Exercise;