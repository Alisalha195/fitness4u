import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const FoodCategoryRouter = express.Router();

// get all coathces
FoodCategoryRouter.get("/", getCoatches);

export default FoodCategoryRouter;