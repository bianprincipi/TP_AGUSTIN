import { Router } from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { isAdmin } from "../middlewares/isAdmin.js";
import { list, getById, create, update, remove } from "../controllers/products.controller.js";

const router = Router();

router.get("/", list);
router.get("/:id", getById);

router.post("/", verifyToken, isAdmin, create);
router.put("/:id", verifyToken, isAdmin, update);
router.delete("/:id", verifyToken, isAdmin, remove);

export default router;
export { router };
