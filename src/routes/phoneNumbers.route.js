import { Router } from "express";

import controller from "../controller/PhoneNumber.controller.js";

const router = Router();

router
	.post("/", controller.create)
	.get("/", controller.getAll)
	.post("/number", controller.getByPhoneNumber)
	.patch("/:id", controller.update)
	.delete("/:id", controller.delete);

export default router;
