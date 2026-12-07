/**
 * Node modules
 */
import express from "express";

/**
 * controllers
 */
import { googleAuth } from "@/controllers/auth";

/**
 * Types
 */
import type { Router } from "express";

const router: Router = express.Router();

router.get("/google", googleAuth);

export default router;
