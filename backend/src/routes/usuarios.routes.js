import { Router } from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { isAdmin } from "../middlewares/isAdmin.js";
import { listUsers, updateRole } from "../controllers/users.controller.js";

export const router = Router();

router.get("/", verifyToken, isAdmin, listUsers);
router.put("/:id/rol", verifyToken, isAdmin, updateRole);
