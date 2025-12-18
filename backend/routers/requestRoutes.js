import express from "express";
import { getMyBloodDonations } from "../controllers/requestController.js";

const router = express.Router();

// Get donor's blood donations
router.get("/my-blood-donations/:id", getMyBloodDonations);

export default router;
