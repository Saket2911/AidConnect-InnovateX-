import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewMyCampaignDonations = () => {
    const [donations, setDonations] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDonations = async () => {
            const res = await axios.get(`http://localhost:5000/api/campaign/my-donations/${user.id}`);
            setDonations(res.data.donations);
        };
        fetchDonations();
    }, [user.id]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">My Campaign Donations</h1>
            {donations.map(d => (
                <div key={d._id} className="border p-4 rounded cursor-pointer mb-2" onClick={() => navigate(`/campaign/analyze/${d.campaign._id}`)}>
                    <h2>{d.campaign.title}</h2>
                    <p>{d.goods.map(g => `${g.name} (${g.quantity})`).join(", ")}</p>
                </div>
            ))}
        </div>
    );
};

export default ViewMyCampaignDonations;
