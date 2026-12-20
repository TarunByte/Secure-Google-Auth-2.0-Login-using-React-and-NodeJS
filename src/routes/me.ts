/**
 * Node modules
 */
import express from "express";

/**
 * Controllers
 */
import { getMe } from "@/controllers/me";

/**
 * Types
 */
import type { Router } from "express";

const router: Router = express.Router();

router.get("/me", getMe);

export default router;
