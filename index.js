import express from "express";
import bootstrap from "./Src/app.controller.js";
import dotenv from "dotenv";
import {resolve} from "path";
dotenv.config({path:"./Src/config/.env.dev"})
import chalk from "chalk";

const app = express();
const port = process.env.PORT || 5000;




await bootstrap(app , express)

app.listen(port , ()=>{
    console.log(
        chalk.bgBlue
        (chalk.black(`Server is running on http://localhost:${port}`))
    )
})