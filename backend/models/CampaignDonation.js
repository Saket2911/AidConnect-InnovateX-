import mongoose from "mongoose";

const campaignDonationSchema = new mongoose.Schema({
    donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", required: true },
    goods: [
        {
            name: String,
            quantity: Number
        }
    ],
    notes: { type: String },
    status: { type: String, enum: ["Pending", "Allotted"], default: "Pending" },
    donatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("CampaignDonation", campaignDonationSchema);
