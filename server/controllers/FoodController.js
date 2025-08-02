
import Food from "../models/food.js";

export const getFoods = async (req , res) => {
   
   try {
      const foods = await Food.find({});
      // console.log("foods before :",foods);
      if(foods?.length > 0) {
         console.log("foods :",foods)
         res.status(200).json(foods)
      }
      else
         res.status(400).json({message:"no foods found!"})
   } catch(error) {
      res.status(500).json({message:error.message})
   }
}

export const createFood = async (req , res) => {
   
   console.log("in food controller !");
   // try {
      const {name } = req.body
      // console.log("username :",username)
      const food = await Food.create({
         name:name
      });

      console.log("food :",food);
      res.status(200).json(food);

   // } catch(error) {
   // 	res.status(500).send(error.message)
   // }
}