import express from "express";

import {getFoods,createFood} from "../controllers/FoodController.js";

const FoodRouter = express.Router();

// get all foods
FoodRouter.get("/", getFoods);
FoodRouter.post("/create", createFood);

export default FoodRouter;