import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const NutritionSystemRouter = express.Router();

// get all coathces
NutritionSystemRouter.get("/", getCoatches);

export default NutritionSystemRouter;