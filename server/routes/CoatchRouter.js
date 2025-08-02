import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const coatchRouter = express.Router();

// get all coathces
coatchRouter.get("/", getCoatches);

export default coatchRouter;