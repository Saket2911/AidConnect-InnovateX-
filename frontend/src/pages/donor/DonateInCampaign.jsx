import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const DonateInCampaign = () => {
    const { id } = useParams();
    const [campaign, setCampaign] = useState(null);
    const [goods, setGoods] = useState([{ name: "", quantity: 0 }]);
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const fetchCampaign = async () => {
            const res = await axios.get(`http://localhost:5000/api/campaign/${id}`);
            setCampaign(res.data.campaign);
        };
        fetchCampaign();
    }, [id]);

    const handleAddGood = () => setGoods([...goods, { name: "", quantity: 0 }]);
    const handleChangeGood = (index, field, value) => {
        const newGoods = [...goods];
        newGoods[index][field] = value;
        setGoods(newGoods);
    };

    const handleDonate = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/campaign/donate", {
                donor: user.id,
                campaign: id,
                goods,
            });
            toast.success("Donation submitted!");
        } catch (err) {
            toast.error("Error donating");
        }
    };

    if (!campaign) return <p>Loading...</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Donate to: {campaign.title}</h1>
            {goods.map((g, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                    <input value={g.name} onChange={e => handleChangeGood(idx, "name", e.target.value)} placeholder="Item Name" className="border p-2 flex-1" />
                    <input value={g.quantity} onChange={e => handleChangeGood(idx, "quantity", e.target.value)} type="number" placeholder="Quantity" className="border p-2 w-24" />
                </div>
            ))}
            <button onClick={handleAddGood} className="bg-gray-200 p-2 mb-2">Add Item</button>
            <button onClick={handleDonate} className="bg-blue-500 text-white p-2">Donate</button>
        </div>
    );
};

export default DonateInCampaign;
