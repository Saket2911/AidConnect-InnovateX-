import Campaign from "../models/Campaign.js";
import CampaignDonation from "../models/CampaignDonation.js";

// ------------------- Beneficiary -------------------

// Create Campaign
export const createCampaign = async (req, res) => {
    try {
        const { beneficiary, title, description, items, endDate } = req.body;
        const campaign = new Campaign({ beneficiary, title, description, items, endDate });
        await campaign.save();
        res.status(201).json({ message: "Campaign created", campaign });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Get all campaigns (beneficiary or donor)
export const getAllCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find().populate("beneficiary", "name hospitalName");
        res.status(200).json({ campaigns });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Get campaign by ID
export const getCampaignById = async (req, res) => {
    try {
        const campaign = await Campaign.find({ beneficiary: req.params.id }).populate("beneficiary", "name hospitalName").populate("items.patient", "name");
        console.log(campaign)
        if (!campaign) return res.status(404).json({ message: "Campaign not found" });

        res.status(200).json({ campaign });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Update Campaign
export const updateCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ message: "Campaign updated", campaign });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Delete Campaign
export const deleteCampaign = async (req, res) => {
    try {
        await Campaign.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Campaign deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// ------------------- Donor -------------------

// Donate to Campaign
export const donateToCampaign = async (req, res) => {
    try {
        const { donor, campaign, goods, notes } = req.body;
        const donation = new CampaignDonation({ donor, campaign, goods, notes });
        await donation.save();
        res.status(201).json({ message: "Donation submitted", donation });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Get donor's donations
export const getMyCampaignDonations = async (req, res) => {
    try {
        const donations = await CampaignDonation.find({ donor: req.params.donorId }).populate("campaign", "title description").sort({ donatedAt: -1 });
        res.status(200).json({ donations });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// Analyze donations for a donor in a campaign
export const analyzeCampaignDonations = async (req, res) => {
    try {
        const { campaignId, donorId } = req.params;
        const donations = await CampaignDonation.find({ donor: donorId, campaign: campaignId }).populate("campaign").populate("goods.patient", "name");
        res.status(200).json({ donations });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};
