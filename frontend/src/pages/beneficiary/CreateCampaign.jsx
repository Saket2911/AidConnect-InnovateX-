import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CreateCampaign = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [items, setItems] = useState([{ name: "", quantity: 0 }]);

    const user = JSON.parse(localStorage.getItem("user"));

    const handleAddItem = () => setItems([...items, { name: "", quantity: 0 }]);
    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/campaign/create", {
                beneficiary: user.id,
                title,
                description,
                items,
            });
            toast.success("Campaign Created!");
            console.log(res.data);
        } catch (err) {
            toast.error("Error creating campaign");
            console.error(err);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Create Campaign</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 w-full mb-2" />
                <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="border p-2 w-full mb-2" />
                <h2 className="font-semibold mb-2">Goods Required</h2>
                {items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                        <input placeholder="Name" value={item.name} onChange={e => handleItemChange(idx, "name", e.target.value)} className="border p-2 flex-1" />
                        <input type="number" placeholder="Quantity" value={item.quantity} onChange={e => handleItemChange(idx, "quantity", e.target.value)} className="border p-2 w-24" />
                    </div>
                ))}
                <button type="button" onClick={handleAddItem} className="bg-gray-200 p-2 mb-2">Add Item</button>
                <button type="submit" className="bg-blue-500 text-white p-2">Create Campaign</button>
            </form>
        </div>
    );
};

export default CreateCampaign;
