import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewAvailableCampaigns = () => {
    const [campaigns, setCampaigns] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCampaigns = async () => {
            const res = await axios.get("http://localhost:5000/api/campaign/available");
            setCampaigns(res.data.campaigns);
        };
        fetchCampaigns();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Available Campaigns</h1>
            <ul>
                {campaigns.map(c => (
                    <li key={c._id} className="border p-4 rounded cursor-pointer hover:bg-gray-100" onClick={() => navigate(`/campaign/donate/${c._id}`)}>
                        <h2 className="font-semibold">{c.title}</h2>
                        <p>{c.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ViewAvailableCampaigns;
