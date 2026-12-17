import { Router } from "express";
import { getBooks, getBookById, addFeedback } from "../controllers/book.controller.js";
import { authenticate, requireMember } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", getBooks);
router.get("/:id", getBookById);
router.post("/:id/feedback", authenticate, requireMember, addFeedback);

export default router;