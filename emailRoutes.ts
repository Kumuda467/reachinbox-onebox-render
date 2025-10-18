import express from "express";
import { searchEmails } from "../controllers/emailController";

const router = express.Router();
router.get("/search", searchEmails);
export default router;
