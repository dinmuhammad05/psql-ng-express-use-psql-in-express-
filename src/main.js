import express from "express";

import router from "./routes/index.route.js";
import { connectDb } from "./db/index.js";
import { globalErrorHandle } from "./error/globalHandleError.js";

const app = express();

app.use(express.json());

app.use("/api", router);


await connectDb();

app.use(globalErrorHandle);

app.listen(1024, () => console.log(`server running on port`, 1024));
