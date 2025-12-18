import Donation from "../models/requestSchema.js";

// Get donor's donations (blood or organ)
export const getMyBloodDonations = async (req, res) => {
    try {
        const donorId = req.params.id;

        // Fetch all donations by this donor
        const donations = await Donation.find({ donor: donorId, type: "Blood" })
            .populate("patient", "name bloodGroup") // populate patient info if assigned
            .sort({ date: -1 }); // use 'date' field from Donation schema

        console.log("DonorID:", donorId);
        console.log("My Blood Donations:", donations);

        res.status(200).json({ donations });
    } catch (error) {
        console.error("Error fetching donations:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
