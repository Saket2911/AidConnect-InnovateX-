import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const CampaignDetails = () => {
    const { id } = useParams();
    const [campaign, setCampaign] = useState(null);
    const [donations, setDonations] = useState([]);

    const fetchCampaign = async () => {
        const res = await axios.get(`http://localhost:5000/api/campaign/beneficiary/${id}`);
        setCampaign(res.data.campaign);
    };

    const fetchDonations = async () => {
        const res = await axios.get(`http://localhost:5000/api/campaign/my-donations/${campaign?.beneficiary._id}`);
        setDonations(res.data.donations);
    };

    useEffect(() => {
        fetchCampaign();
    }, [id]);

    useEffect(() => {
        if (campaign) fetchDonations();
    }, [campaign]);

    if (!campaign) return <p>Loading...</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">{campaign.title}</h1>
            <p>{campaign.description}</p>

            <h2 className="text-xl font-semibold mt-4">Donations Received</h2>
            {donations.length > 0 ? (
                <ul>
                    {donations.map(d => (
                        <li key={d._id}>{d.donor.name} donated: {d.goods.map(g => `${g.name} (${g.quantity})`).join(", ")}</li>
                    ))}
                </ul>
            ) : <p>No donations yet.</p>}
        </div>
    );
};

export default CampaignDetails;
