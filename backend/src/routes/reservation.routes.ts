import { Router } from "express";
import {
  createReservation,
  getMyReservations,
  checkBookReservation,
  cancelReservation,
} from "../controllers/reservation.controller.js";
import { authenticate, requireMember } from "../middleware/auth.middleware.js";

const router = Router();

// Reservations are available to MEMBER; LIBRARIAN is restricted to dashboard endpoints
router.use(authenticate, requireMember);

router.post("/", createReservation);
router.get("/my", getMyReservations);
router.get("/check/:bookId", checkBookReservation);
router.patch("/:id/cancel", cancelReservation);

export default router;
