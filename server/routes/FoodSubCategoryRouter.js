import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const FoodSubCategoryRouter = express.Router();

// get all coathces
FoodSubCategoryRouter.get("/", getCoatches);

export default FoodSubCategoryRouter;