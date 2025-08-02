
import mongoose from "mongoose";
  
 const UserSystemSchema = new mongoose.Schema({
    username: {
      type: String,
      required: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type : String,
      required: true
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
      // required: true
    },
    
    breifInfo: {
      type : String,
      required: false
    },
    image: {
      type : String,
      required: false,
      default: "user"
    },
    date: { type: Date, default: Date.now },
    // authenticated : {
    //   type: Boolean,
    //   required: true,
    //   default: false
    // }
 });
const UserSystem = mongoose.model("UserSystem", UserSystemSchema);
export default UserSystem;