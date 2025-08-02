import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const TrainingPlanRouter = express.Router();

// get all coathces
TrainingPlanRouter.get("/", getCoatches);

export default TrainingPlanRouter;