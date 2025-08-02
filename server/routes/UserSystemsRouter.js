import express from "express";

import {getCoatches} from "../controllers/CoatchController.js";


const UserSystemsRouter = express.Router();

// get all coathces
UserSystemsRouter.get("/", getCoatches);

export default UserSystemsRouter;