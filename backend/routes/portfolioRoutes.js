import { Router } from "express";
import { getHealth, getMessages, submitContact } from "../controllers/contactController.js";

const router = Router();

router.get("/health", getHealth);
router.post("/contact", submitContact);
router.get("/messages", getMessages);

export default router;
