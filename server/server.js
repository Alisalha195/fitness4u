
import express from "express";
import dotenv from "dotenv"
import path from "path";
import { fileURLToPath } from 'url';
import connectDB from "./db/connection.js";
import multer from "multer";
import cors from "cors"; 

import coatchRouter from "./routes/CoatchRouter.js"
import UserRouter from "./routes/UserRouter.js"
import AuthRouter from "./routes/AuthRouter.js"

import CategoryRouter from "./routes/CategoryRouter.js"
import ExerciseRouter from "./routes/ExerciseRouter.js"
import FoodCategoryRouter from "./routes/FoodCategoryRouter.js"

import FoodSubCategoryRouter from "./routes/FoodSubCategoryRouter.js"
import FoodRouter from "./routes/FoodRouter.js"
import NutritionSourceRouter from "./routes/NutritionSourceRouter.js"

import NutritionSystemRouter from "./routes/NutritionSystemRouter.js"
import TrainingPlanRouter from "./routes/TrainingPlanRouter.js"
import UserSystemsRouter from "./routes/UserSystemsRouter.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename);
// console.log(__dirname);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(express.json());

const port = process.env.PORT || 5000;
try {
  connectDB();
  app.listen(port , () => {console.log(`Server is running on port ${port}`)})

} catch(error) {
  console.log(error)
}

// app routes
app.use("/auth" , AuthRouter);
app.use("/coatchs" , coatchRouter);
app.use("/users" , UserRouter);
app.use("/categories" , CategoryRouter);
app.use("/exercises" , ExerciseRouter);
app.use("/foodcategories" , FoodCategoryRouter);
app.use("/foodsubcategories" , FoodSubCategoryRouter);
app.use("/foods" , FoodRouter);
app.use("/nutritionsources" , NutritionSourceRouter);
app.use("/nutritionsystems" , NutritionSystemRouter);
app.use("/trainingplans" , TrainingPlanRouter);
app.use("/usersystems" , UserSystemsRouter);


app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  // return res.status(statusCode).json({
  //   success: false,
  //   statusCode,
  //   message,
  // });
})

