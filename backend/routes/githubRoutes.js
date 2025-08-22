import express from "express";
import { getUserReposWithReadmes } from "../controllers/githubController.js";

const router = express.Router();

// GET /api/github/:username
router.get("/:username", getUserReposWithReadmes);

export default router;
