
import mongoose from "mongoose";
 
const CategorySchema = new mongoose.Schema({     
  name : {
    type: String,
    required: true
  },

 
//   date: { type: Date, default: Date.now },
});
 
const Categorie = mongoose.model("Categorie", CategorySchema);
export default Categorie;