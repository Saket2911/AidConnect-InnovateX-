import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const AnalyzeCampaignDonations = () => {
    const { id } = useParams(); // campaignId
    const user = JSON.parse(localStorage.getItem("user"));
    const [donations, setDonations] = useState([]);

    useEffect(() => {
        const fetchDonations = async () => {
            const res = await axios.get(`http://localhost:5000/api/campaign/analyze/${id}/${user.id}`);
            setDonations(res.data.donations);
        };
        fetchDonations();
    }, [id, user.id]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Donation Analysis</h1>
            {donations.length === 0 ? <p>No donations yet.</p> :
                donations.map(d => (
                    <div key={d._id} className="border p-4 rounded mb-2">
                        <h2>Goods Donated:</h2>
                        <ul>
                            {d.goods.map((g, idx) => (
                                <li key={idx}>{g.name} - {g.quantity} {g.patient ? `→ Assigned to ${g.patient.name}` : ""}</li>
                            ))}
                        </ul>
                        <p>Status: {d.status}</p>
                    </div>
                ))
            }
        </div>
    );
};

export default AnalyzeCampaignDonations;
