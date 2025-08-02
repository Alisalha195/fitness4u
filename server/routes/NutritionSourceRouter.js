import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const NutritionSourceRouter = express.Router();

// get all coathces
NutritionSourceRouter.get("/", getCoatches);

export default NutritionSourceRouter;