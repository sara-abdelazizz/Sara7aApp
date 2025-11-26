import fs from "node:fs";
import path from "node:path";
import morgan from "morgan";

const __dirname = path.resolve();


export function attachRouterWithLogger(app, routePath, router, logFileName) {
    const logStream = fs.createWriteStream(path.join(__dirname, "./src/logs", logFileName), { flags: "a" });
    app.use(routePath, morgan("combined", { stream: logStream }), router);

    app.use(router, morgan("dev"), router);
}