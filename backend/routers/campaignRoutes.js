import express from "express";
import {
    createCampaign,
    getAllCampaigns,
    getCampaignById,
    updateCampaign,
    deleteCampaign,
    donateToCampaign,
    getMyCampaignDonations,
    analyzeCampaignDonations
} from "../controllers/campaignControllers.js";

const router = express.Router();

// Beneficiary APIs
router.post("/create", createCampaign);
router.get("/beneficiary", getAllCampaigns); // all campaigns for this beneficiary
router.get("/beneficiary/:id", getCampaignById);
router.put("/update/:id", updateCampaign);
router.delete("/delete/:id", deleteCampaign);

// Donor APIs
router.get("/available", getAllCampaigns); // all campaigns for donors
router.post("/donate", donateToCampaign);
router.get("/my-donations/:donorId", getMyCampaignDonations);
router.get("/analyze/:campaignId/:donorId", analyzeCampaignDonations);

export default router;
