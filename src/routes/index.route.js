import {Router} from "express";

import userRouter from "./user.route.js";
import phoneRouter from "./phoneNumbers.route.js";
import addressRouter from "./address.routes.js";

const router = Router();

router.use("/user", userRouter)
    .use("/phone", phoneRouter)
    .use("/address", addressRouter);


export default router;