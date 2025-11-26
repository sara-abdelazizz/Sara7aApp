import authRouter from "./Modules/Auth/auth.controller.js"
import userRouter from "./Modules/User/user.controller.js"
import messageRouter from "./Modules/Messages/message.controller.js"
import connectDB from "./DB/connection.js";
import { globalErrorHandler } from "./Utils/globalErrorHandler.utils.js"
import cors from "cors";
import path from "node:path";
import morgan from "morgan";
import { attachRouterWithLogger } from "./Utils/Logger/logger.util.js";
import helmet from "helmet";
import { corsOption } from "./Utils/cors/cors.utils.js";
import { rateLimit } from "express-rate-limit"


const bootstrap = async (app, express) => {
    app.use(express.json());

    app.get("/", (req, res) => {
        return res.status(201).json({ message: "Hello from global handler" })
    })

    app.use(helmet());
    await connectDB();
    const limiter = rateLimit({
        windowMs: 5 * 60 * 1000,
        limit:5,
        message:{
            statusCode:429,
            message:"too many request try again later"
        },
        legacyHeaders:false,

    })
    app.use(limiter)

    attachRouterWithLogger(app, "/api/v1/auth", authRouter, "auth.log");
    attachRouterWithLogger(app, "/api/v1/user", userRouter, "user.log");
    attachRouterWithLogger(app, "/api/v1/message", messageRouter, "message.log");

    app.use(cors(corsOption()));
    app.use("/uploads", express.static(path.resolve("./Src/uploads")));
    app.use("/api/v1/auth", authRouter);
    app.use("/api/v1/user", userRouter);
    app.use("/api/v1/message", messageRouter);





    app.all("/*dummy", (req, res) => {
        return res.status(500).json({ message: "Handler not found" })
    });



    app.use(globalErrorHandler);

}

export default bootstrap;