/**
 * Node modules
 */
import express from "express";

/**
 * Routers
 */
import authRoutes from "@/routes/auth";

/**
 * Types
 */
import type { Router } from "express";

const router: Router = express.Router();

router.use("/auth", authRoutes);

export default router;
