import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewAllCampaigns = () => {
    const [campaigns, setCampaigns] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCampaigns = async () => {
            const res = await axios.get("http://localhost:5000/api/campaign/beneficiary");
            setCampaigns(res.data.campaigns.filter(c => c.beneficiary._id === user.id));
        };
        fetchCampaigns();
    }, [user.id]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">My Campaigns</h1>
            <ul className="space-y-4">
                {campaigns.map(c => (
                    <li key={c._id} className="border p-4 rounded cursor-pointer hover:bg-gray-100" onClick={() => navigate(`/campaign/details/${c._id}`)}>
                        <h2 className="font-semibold">{c.title}</h2>
                        <p>{c.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ViewAllCampaigns;
