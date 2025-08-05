import { Router } from "express";

import controller from "../controller/Address.controller.js";

const router = Router();

router
    .post("/", controller.create)
    .post("/manzil", controller.getByAdress)
    .get("/", controller.getAll)
    .patch("/:id", controller.update)
    .delete("/:id", controller.delete);

export default router;
